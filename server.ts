import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import type { LectureSession, OralDifficulty, OralEvaluationResult, PredictedQuestion } from './src/types/lecture.ts';
import { answerLectureQuestionFree, type AiChatHistoryTurn } from './src/utils/freeLectureAssistant.ts';
import { evaluateOralAnswerFree, resolveOralScale } from './src/utils/freeOralEvaluator.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });
dotenv.config({ path: path.resolve(__dirname, '.env.local'), override: false });

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

function resolveGeminiApiKey(): string | undefined {
  return process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || process.env.API_KEY;
}

function getAiClient(): GoogleGenAI {
  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    throw new Error('MISSING_GEMINI_API_KEY');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function getAudioAiClient(): GoogleGenAI {
  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    throw new Error('MISSING_GEMINI_API_KEY');
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function stripDataUrlPrefix(base64OrDataUrl: string): string {
  const commaIdx = base64OrDataUrl.indexOf(',');
  if (commaIdx !== -1 && base64OrDataUrl.slice(0, commaIdx).includes('base64')) {
    return base64OrDataUrl.slice(commaIdx + 1);
  }
  return base64OrDataUrl;
}

function normalizeAudioMimeType(mimeType: string): string {
  const clean = mimeType.split(';')[0].trim().toLowerCase();
  if (clean === 'audio/x-wav' || clean === 'audio/wave') return 'audio/wav';
  if (clean === 'audio/x-m4a' || clean === 'audio/mp4') return 'audio/mp4';
  if (clean === 'audio/mpeg') return 'audio/mp3';
  if (clean === 'video/webm') return 'audio/webm';
  return clean || 'audio/webm';
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const rawMessage = err instanceof Error ? err.message : String(err);
  const lower = rawMessage.toLowerCase();

  if (rawMessage === 'MISSING_GEMINI_API_KEY' || !resolveGeminiApiKey()) {
    return {
      status: 500,
      message:
        'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Hãy mở bảng Settings > Secrets trong AI Studio để chọn hoặc thêm GEMINI_API_KEY, sau đó thử lại.',
    };
  }
  if (lower.includes('api_key_invalid') || lower.includes('permission_denied') || lower.includes('403')) {
    return {
      status: 403,
      message: 'API key không hợp lệ hoặc thiếu quyền truy cập. Vui lòng kiểm tra lại trong Settings > Secrets.',
    };
  }
  if (lower.includes('resource_exhausted') || lower.includes('429')) {
    return {
      status: 429,
      message: 'Hệ thống đang chạm giới hạn lượt gọi tạm thời. Vui lòng thử lại sau ít phút.',
    };
  }
  if (lower.includes('404') || lower.includes('not_found')) {
    return {
      status: 404,
      message: 'Không tìm thấy mô hình xử lý phù hợp trên API.',
    };
  }
  return {
    status: 500,
    message: `Không thể xử lý yêu cầu lúc này: ${rawMessage}`,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '50mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  // 1. Transcribe pre-recorded or live-recorded lecture audio
  app.post('/api/transcribe-audio', async (req: Request, res: Response) => {
    try {
      const { audioBase64, mimeType } = req.body as {
        audioBase64?: string;
        mimeType?: string;
      };

      if (!audioBase64 || typeof audioBase64 !== 'string') {
        res.status(400).json({ error: 'Vui lòng cung cấp dữ liệu âm thanh để chép lời giảng.' });
        return;
      }

      const cleanBase64 = stripDataUrlPrefix(audioBase64);
      const cleanMime = normalizeAudioMimeType(mimeType || 'audio/webm');

      const interaction = await getAudioAiClient().interactions.create({
        model: 'gemini-3.5-transcribe',
        input: [
          {
            type: 'audio',
            data: cleanBase64,
            mime_type: cleanMime,
          },
          {
            type: 'text',
            text:
              'Hãy chép lại thật chính xác nội dung lời giảng trong tệp âm thanh bằng tiếng Việt ' +
              '(giữ nguyên các thuật ngữ chuyên ngành hoặc tên riêng tiếng Anh nếu có). ' +
              'Ngắt đoạn rõ ràng theo ý và giữ lại đầy đủ các câu giảng viên nhấn mạnh, lưu ý thi cử hoặc ví dụ minh họa.',
          },
        ],
        store: false,
      });

      const transcript = (interaction.output_text || '').trim();
      if (!transcript) {
        res.status(422).json({
          error: 'Không nhận diện được lời nói rõ ràng trong đoạn âm thanh. Bạn hãy thử ghi gần micro hơn hoặc kiểm tra tệp âm thanh.',
        });
        return;
      }

      res.json({ transcript });
    } catch (err) {
      console.error('Error in /api/transcribe-audio:', err);
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // 2. Analyze uploaded slides (images/PDF) + lecture speech transcript -> structured notes & oral exam tips
  app.post('/api/analyze-lecture', async (req: Request, res: Response) => {
    try {
      const {
        courseName,
        sessionTitle,
        lecturerName,
        slides = [],
        rawTranscript = '',
        extraNotes = '',
      } = req.body as {
        courseName?: string;
        sessionTitle?: string;
        lecturerName?: string;
        slides?: Array<{ name?: string; mimeType: string; base64: string }>;
        rawTranscript?: string;
        extraNotes?: string;
      };

      const hasSlides = Array.isArray(slides) && slides.length > 0;
      const hasTranscript = typeof rawTranscript === 'string' && rawTranscript.trim().length > 0;
      const hasExtra = typeof extraNotes === 'string' && extraNotes.trim().length > 0;

      if (!hasSlides && !hasTranscript && !hasExtra) {
        res.status(400).json({
          error: 'Vui lòng tải lên ít nhất 1 slide/video bài giảng hoặc nhập/ghi âm lời giảng để hệ thống tổng hợp.',
        });
        return;
      }

      const contentBlocks: Array<
        | { type: 'image'; mime_type: string; data: string }
        | { type: 'document'; mime_type: string; data: string }
        | { type: 'video'; mime_type: string; data: string }
        | { type: 'text'; text: string }
      > = [];

      if (hasSlides) {
        for (const slide of slides.slice(0, 16)) {
          const cleanBase64 = stripDataUrlPrefix(slide.base64);
          const mime = (slide.mimeType || '').toLowerCase();
          if (mime === 'application/pdf') {
            contentBlocks.push({
              type: 'document',
              mime_type: 'application/pdf',
              data: cleanBase64,
            });
          } else if (mime.startsWith('image/')) {
            contentBlocks.push({
              type: 'image',
              mime_type: mime,
              data: cleanBase64,
            });
          } else if (mime.startsWith('video/')) {
            const normalizedVideoMime = mime === 'video/quicktime' ? 'video/mp4' : mime;
            contentBlocks.push({
              type: 'video',
              mime_type: normalizedVideoMime,
              data: cleanBase64,
            });
          }
        }
      }

      const promptParts = [
        `Môn học: ${courseName?.trim() || 'Chưa đặt tên'}`,
        `Tên buổi học / chủ đề: ${sessionTitle?.trim() || 'Bài giảng mới'}`,
        lecturerName?.trim() ? `Giảng viên: ${lecturerName.trim()}` : '',
        hasTranscript
          ? `\n--- NGUYÊN VĂN LỜI GIẢNG ---\n${rawTranscript.trim()}`
          : '\n(Chưa có văn bản lời giảng dán kèm — nếu có tệp video hoặc slide/PDF đính kèm, hãy đọc kỹ chữ trên từng slide và nghe/chép lại lời giảng từ tệp đính kèm.)',
        hasExtra ? `\n--- GHI CHÚ THÊM CỦA SINH VIÊN ---\n${extraNotes.trim()}` : '',
        `\n--- YÊU CẦU TỔNG HỢP ---
Hãy đóng vai trợ lý học tập đại học chuyên nghiệp tại Việt Nam và thực hiện 3 nhiệm vụ sau bằng tiếng Việt chuẩn xác, súc tích, dễ học thuộc:
1. Chép & chuẩn hóa nội dung từng Slide (từ ảnh/PDF hoặc các trang slide trong video đính kèm): trích xuất tiêu đề/đề bài, ý cốt lõi, định nghĩa, cú pháp/công thức/thuật ngữ hiển thị chuẩn xác trên slide, và phần giảng viên nói mở rộng thêm ngoài slide.
2. Biên tập lại Lời giảng thành các phần mạch lạc: bỏ từ đệm ("ờ", "à", "thì là"), giữ nguyên ví dụ thực tế, lời giải mẫu và các câu giảng viên nhấn mạnh.
3. ĐẶC BIỆT QUAN TRỌNG — Trích xuất Sổ tay Lưu ý khi Thi Vấn Đáp:
   - Những điểm giảng viên nhấn mạnh hoặc nói thêm ngoài slide (rất hay bị hỏi xoáy khi thi vấn đáp).
   - 4 đến 6 câu hỏi vấn đáp dự kiến đa dạng mức độ ("Cơ bản", "Vận dụng", "Phản biện"), mỗi câu kèm dàn ý trả lời ngắn gọn (trình bày được trong 30–60 giây), danh sách từ khóa bắt buộc phải nêu ra để ăn điểm, và bẫy trả lời sai thường gặp.
   - Các lỗi/bẫy phổ biến và cách phòng tránh khi đối đáp với hội đồng chấm thi.
   - Mẹo trình bày và tác phong vấn đáp gắn trực tiếp với bài học này.`,
      ]
        .filter(Boolean)
        .join('\n');

      contentBlocks.push({ type: 'text', text: promptParts });

      const interaction = await getAiClient().interactions.create({
        model: 'gemini-4-hydrogen',
        system_instruction:
          'Bạn là chuyên gia sư phạm đại học giúp sinh viên chép bài giảng từ slide, biên tập lời giảng và luyện thi vấn đáp đạt điểm cao. Luôn trả lời hoàn toàn bằng JSON hợp lệ theo schema được chỉ định, viết tiếng Việt tự nhiên, học thuật, chính xác, không bịa đặt dữ kiện không có trong tài liệu.',
        input: contentBlocks,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              summary: {
                type: 'string',
                description: 'Tóm tắt tổng quan buổi học trong 2-3 câu rõ ràng.',
              },
              slideNotes: {
                type: 'array',
                description: 'Danh sách nội dung đã chép từ từng slide.',
                items: {
                  type: 'object',
                  properties: {
                    slideNumber: { type: 'string', description: 'Ví dụ: Slide 01 hoặc Trang 1-2' },
                    title: { type: 'string' },
                    keyPoints: { type: 'array', items: { type: 'string' } },
                    formulasOrTerms: { type: 'array', items: { type: 'string' } },
                    lecturerAddition: {
                      type: 'string',
                      description: 'Ý giảng viên giải thích thêm ngoài chữ trên slide (nếu không có ghi "Bám sát nội dung slide").',
                    },
                  },
                  required: ['slideNumber', 'title', 'keyPoints', 'formulasOrTerms', 'lecturerAddition'],
                },
              },
              cleanedLectureNotes: {
                type: 'array',
                description: 'Lời giảng đã được biên tập sạch sẽ theo từng mục.',
                items: {
                  type: 'object',
                  properties: {
                    sectionTitle: { type: 'string' },
                    content: { type: 'string' },
                    emphasisNote: {
                      type: 'string',
                      description: 'Câu nhấn mạnh của giảng viên trong phần này nếu có.',
                    },
                  },
                  required: ['sectionTitle', 'content'],
                },
              },
              oralExamTips: {
                type: 'object',
                properties: {
                  emphasizedPoints: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        topic: { type: 'string' },
                        whatLecturerSaid: { type: 'string' },
                        whyItMatters: { type: 'string' },
                      },
                      required: ['topic', 'whatLecturerSaid', 'whyItMatters'],
                    },
                  },
                  predictedQuestions: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        id: { type: 'string' },
                        difficulty: {
                          type: 'string',
                          enum: ['Cơ bản', 'Vận dụng', 'Phản biện'],
                        },
                        question: { type: 'string' },
                        modelAnswerOutline: { type: 'array', items: { type: 'string' } },
                        mandatoryKeywords: { type: 'array', items: { type: 'string' } },
                        commonTrap: { type: 'string' },
                      },
                      required: [
                        'id',
                        'difficulty',
                        'question',
                        'modelAnswerOutline',
                        'mandatoryKeywords',
                        'commonTrap',
                      ],
                    },
                  },
                  trapWarnings: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        mistake: { type: 'string' },
                        howToAvoid: { type: 'string' },
                      },
                      required: ['mistake', 'howToAvoid'],
                    },
                  },
                  deliveryTips: {
                    type: 'array',
                    items: { type: 'string' },
                  },
                },
                required: ['emphasizedPoints', 'predictedQuestions', 'trapWarnings', 'deliveryTips'],
              },
            },
            required: ['summary', 'slideNotes', 'cleanedLectureNotes', 'oralExamTips'],
          },
        },
      });

      const rawJson = (interaction.output_text || '').trim();
      if (!rawJson) {
        res.status(502).json({ error: 'Mô hình chưa trả về dữ liệu phân tích. Vui lòng thử lại.' });
        return;
      }

      const parsed = JSON.parse(rawJson);
      res.json(parsed);
    } catch (err) {
      console.error('Error in /api/analyze-lecture:', err);
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // 3. Evaluate student's oral exam answer (uses Gemini if configured, or free rubric grader without API key)
  app.post('/api/evaluate-oral-answer', async (req: Request, res: Response) => {
    let parsedAnswerForFallback = '';
    let parsedBodyForFallback: {
      question?: string;
      difficulty?: OralDifficulty;
      courseName?: string;
      modelAnswerOutline?: string[];
      mandatoryKeywords?: string[];
      commonTrap?: string;
    } = {};

    try {
      const {
        question,
        difficulty,
        courseName,
        modelAnswerOutline = [],
        mandatoryKeywords = [],
        commonTrap = '',
        studentAnswerText = '',
        audioBase64,
        mimeType,
      } = req.body as {
        question?: string;
        difficulty?: OralDifficulty;
        courseName?: string;
        modelAnswerOutline?: string[];
        mandatoryKeywords?: string[];
        commonTrap?: string;
        studentAnswerText?: string;
        audioBase64?: string;
        mimeType?: string;
      };

      if (!question) {
        res.status(400).json({ error: 'Thiếu nội dung câu hỏi vấn đáp.' });
        return;
      }

      parsedBodyForFallback = {
        question,
        difficulty,
        courseName,
        modelAnswerOutline,
        mandatoryKeywords,
        commonTrap,
      };

      let finalAnswer = (studentAnswerText || '').trim();
      const apiKey = resolveGeminiApiKey();

      if (audioBase64 && typeof audioBase64 === 'string') {
        if (!apiKey) {
          if (!finalAnswer) {
            res.status(400).json({
              error:
                'Chế độ ghi âm tệp cần API key, hãy dùng nút Nói trả lời qua Micro trực tiếp trên Chrome/Edge hoặc gõ câu trả lời để chấm miễn phí.',
            });
            return;
          }
        } else {
          const cleanBase64 = stripDataUrlPrefix(audioBase64);
          const cleanMime = normalizeAudioMimeType(mimeType || 'audio/webm');

          const tx = await getAudioAiClient().interactions.create({
            model: 'gemini-3.5-transcribe',
            input: [
              { type: 'audio', data: cleanBase64, mime_type: cleanMime },
              {
                type: 'text',
                text: 'Chép lại chính xác câu trả lời vấn đáp của sinh viên bằng tiếng Việt.',
              },
            ],
            store: false,
          });

          const transcribed = (tx.output_text || '').trim();
          if (transcribed) {
            finalAnswer = finalAnswer ? `${finalAnswer}\n${transcribed}` : transcribed;
          }
        }
      }

      if (!finalAnswer) {
        res.status(400).json({
          error: 'Chưa nhận được câu trả lời. Bạn hãy gõ câu trả lời hoặc nói qua Micro của mình.',
        });
        return;
      }

      parsedAnswerForFallback = finalAnswer;

      // Use free zero-API-key rubric evaluator whenever no paid/external GEMINI_API_KEY is configured
      if (!apiKey) {
        const freeResult = evaluateOralAnswerFree({
          question,
          difficulty,
          courseName,
          modelAnswerOutline,
          mandatoryKeywords,
          commonTrap,
          studentAnswerText: finalAnswer,
        });
        res.json(freeResult);
        return;
      }

      const { maxScore } = resolveOralScale(courseName);

      const evalPrompt = `Môn học: ${courseName || 'Chưa rõ'}
Thang điểm tối đa của câu này: ${maxScore} điểm
Câu hỏi thi vấn đáp: ${question}
Dàn ý chuẩn cần đạt: ${modelAnswerOutline.join(' | ')}
Từ khóa bắt buộc phải nhắc tới: ${mandatoryKeywords.join(', ')}
Bẫy cần tránh: ${commonTrap}

Câu trả lời của sinh viên:
"${finalAnswer}"

Hãy chấm trên thang điểm từ 0 đến ${maxScore} và nhận xét trực tiếp như một giảng viên hỏi thi vấn đáp thân thiện nhưng chặt chẽ về chuyên môn.`;

      const evaluation = await getAiClient().interactions.create({
        model: 'gemini-4-hydrogen',
        system_instruction:
          `Bạn là giảng viên đại học chấm thi vấn đáp. Hãy đánh giá khách quan trên thang điểm tối đa ${maxScore} điểm dựa trên từ khóa bắt buộc, tính logic khi trình bày miệng, chỉ ra bẫy nếu sinh viên mắc phải, và đưa ra 1 câu hỏi phụ (follow-up) sát thực tế.`,
        input: evalPrompt,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              verdict: {
                type: 'string',
                enum: ['Đạt tốt', 'Cần bổ sung ý', 'Lạc trọng tâm'],
              },
              score: {
                type: 'number',
                description: `Điểm chấm trên thang ${maxScore}.`,
              },
              matchedKeywords: { type: 'array', items: { type: 'string' } },
              missingKeywords: { type: 'array', items: { type: 'string' } },
              examinerFeedback: { type: 'string' },
              suggestedFollowUp: { type: 'string' },
              improvedSample: {
                type: 'string',
                description: 'Mẫu câu trả lời trôi chảy trong 30 giây để sinh viên tham khảo.',
              },
            },
            required: [
              'verdict',
              'score',
              'matchedKeywords',
              'missingKeywords',
              'examinerFeedback',
              'suggestedFollowUp',
              'improvedSample',
            ],
          },
        },
      });

      const parsedEval = JSON.parse((evaluation.output_text || '').trim()) as {
        verdict: OralEvaluationResult['verdict'];
        score?: number;
        matchedKeywords: string[];
        missingKeywords: string[];
        examinerFeedback: string;
        suggestedFollowUp: string;
        improvedSample: string;
      };
      const step = maxScore <= 2 ? 4 : 2;
      const rawScore = typeof parsedEval.score === 'number' ? parsedEval.score : maxScore * 0.7;
      const clampedScore = Math.round(Math.max(0, Math.min(maxScore, rawScore)) * step) / step;

      res.json({
        transcribedAnswer: finalAnswer,
        ...parsedEval,
        score: clampedScore,
        maxScore,
      });
    } catch (err) {
      console.error('Error in /api/evaluate-oral-answer:', err);
      if (parsedAnswerForFallback && parsedBodyForFallback.question) {
        const fallbackResult = evaluateOralAnswerFree({
          question: parsedBodyForFallback.question,
          difficulty: parsedBodyForFallback.difficulty,
          courseName: parsedBodyForFallback.courseName,
          modelAnswerOutline: parsedBodyForFallback.modelAnswerOutline || [],
          mandatoryKeywords: parsedBodyForFallback.mandatoryKeywords || [],
          commonTrap: parsedBodyForFallback.commonTrap || '',
          studentAnswerText: parsedAnswerForFallback,
        });
        res.json(fallbackResult);
        return;
      }
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // 4. AI Discussion / Q&A assistant (uses Gemini if configured, or free context retrieval over lecture notes)
  app.post('/api/ai-chat', async (req: Request, res: Response) => {
    const {
      session,
      userMessage = '',
      history = [],
      focusedQuestion,
      latestEvaluation,
      studentDraftAnswer,
    } = req.body as {
      session?: LectureSession;
      userMessage?: string;
      history?: AiChatHistoryTurn[];
      focusedQuestion?: PredictedQuestion;
      latestEvaluation?: OralEvaluationResult | null;
      studentDraftAnswer?: string;
    };

    if (!session || !userMessage.trim()) {
      res.status(400).json({ error: 'Vui lòng nhập câu hỏi để trao đổi.' });
      return;
    }

    const apiKey = resolveGeminiApiKey();
    if (!apiKey) {
      const reply = answerLectureQuestionFree({
        session,
        userMessage,
        history,
        focusedQuestion,
        latestEvaluation,
        studentDraftAnswer,
      });
      res.json({ reply });
      return;
    }

    try {
      const compactSlides = session.slideNotes
        .slice(0, 20)
        .map(
          (s) =>
            `[${s.slideNumber}] ${s.title}: ${s.keyPoints.join(' | ')}${s.lecturerAddition ? ` (GV thêm: ${s.lecturerAddition})` : ''}`
        )
        .join('\n');

      const focusBlock = focusedQuestion
        ? `\n--- CÂU HỎI VẤN ĐÁP ĐANG LUYỆN ---\nCâu hỏi: ${focusedQuestion.question}\nDàn ý chuẩn: ${focusedQuestion.modelAnswerOutline.join(' | ')}\nTừ khóa bắt buộc: ${focusedQuestion.mandatoryKeywords.join(', ')}\nBẫy: ${focusedQuestion.commonTrap}${
            studentDraftAnswer ? `\nBài làm hiện tại của sinh viên: ${studentDraftAnswer}` : ''
          }${latestEvaluation ? `\nKết quả chấm gần nhất: ${latestEvaluation.score ?? ''}/${latestEvaluation.maxScore ?? ''} - ${latestEvaluation.examinerFeedback}` : ''}`
        : '';

      const historyText = history
        .slice(-6)
        .map((h) => `${h.role === 'user' ? 'Sinh viên' : 'Trợ giảng AI'}: ${h.content}`)
        .join('\n');

      const chatPrompt = `Môn học: ${session.courseName}
Bài học: ${session.sessionTitle}
Tóm tắt: ${session.summary}

--- NỘI DUNG SLIDE & LỜI GIẢNG ---
${compactSlides}
${focusBlock}
${historyText ? `\n--- LỊCH SỬ TRAO ĐỔI ---\n${historyText}` : ''}

Sinh viên hỏi: ${userMessage.trim()}`;

      const interaction = await getAiClient().interactions.create({
        model: 'gemini-4-hydrogen',
        system_instruction:
          'Bạn là trợ giảng đại học thân thiện giúp sinh viên ôn thi vấn đáp bằng tiếng Việt. Trả lời rõ ràng, ngắn gọn, bám sát slide, lời giảng và câu hỏi vấn đáp đang học.',
        input: chatPrompt,
        store: false,
      });

      const reply = (interaction.output_text || '').trim();
      if (reply) {
        res.json({ reply });
        return;
      }
      throw new Error('Empty reply');
    } catch (err) {
      console.error('Error in /api/ai-chat (falling back to free assistant):', err);
      const reply = answerLectureQuestionFree({
        session,
        userMessage,
        history,
        focusedQuestion,
        latestEvaluation,
        studentDraftAnswer,
      });
      res.json({ reply });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('/{*splat}', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
