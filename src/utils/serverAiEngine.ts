import { GoogleGenAI } from '@google/genai';
import type {
  LectureSession,
  OralDifficulty,
  OralEvaluationResult,
  PredictedQuestion,
} from '../types/lecture.ts';
import { answerLectureQuestionFree, type AiChatHistoryTurn } from './freeLectureAssistant.ts';
import { evaluateOralAnswerFree, resolveOralScale } from './freeOralEvaluator.ts';

export interface EvaluateOralRequestBody {
  question?: string;
  difficulty?: OralDifficulty;
  courseName?: string;
  modelAnswerOutline?: string[];
  mandatoryKeywords?: string[];
  commonTrap?: string;
  studentAnswerText?: string;
}

export interface AiChatRequestBody {
  session?: LectureSession;
  userMessage?: string;
  history?: AiChatHistoryTurn[];
  focusedQuestion?: PredictedQuestion;
  latestEvaluation?: OralEvaluationResult | null;
  studentDraftAnswer?: string;
}

export function resolveGeminiApiKey(): string | undefined {
  return process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || process.env.API_KEY;
}

export function resolveGroqApiKey(): string | undefined {
  return process.env.GROQ_API_KEY;
}

export function hasAnyAiKey(): boolean {
  return Boolean(resolveGeminiApiKey() || resolveGroqApiKey());
}

export function getGeminiClient(apiVersion?: string): GoogleGenAI {
  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    throw new Error('MISSING_GEMINI_API_KEY');
  }
  return new GoogleGenAI({
    apiKey,
    ...(apiVersion ? { apiVersion } : {}),
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

async function callGroqChat(
  systemInstruction: string,
  userPrompt: string,
  jsonMode = false
): Promise<string> {
  const groqKey = resolveGroqApiKey();
  if (!groqKey) {
    throw new Error('MISSING_GROQ_API_KEY');
  }

  const model = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile';
  const body: Record<string, unknown> = {
    model,
    temperature: jsonMode ? 0.2 : 0.4,
    messages: [
      { role: 'system', content: systemInstruction },
      { role: 'user', content: userPrompt },
    ],
  };

  if (jsonMode) {
    body.response_format = { type: 'json_object' };
  }

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${groqKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Groq API ${res.status}: ${errText.slice(0, 200)}`);
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const text = data.choices?.[0]?.message?.content?.trim() || '';
  if (!text) {
    throw new Error('Groq API returned empty text');
  }
  return text;
}

export async function evaluateOralAnswerWithBestEngine(
  input: EvaluateOralRequestBody & { studentAnswerText: string }
): Promise<OralEvaluationResult> {
  const question = input.question || '';
  const courseName = input.courseName || '';
  const modelAnswerOutline = input.modelAnswerOutline || [];
  const mandatoryKeywords = input.mandatoryKeywords || [];
  const commonTrap = input.commonTrap || '';
  const studentAnswerText = input.studentAnswerText.trim();
  const { maxScore } = resolveOralScale(courseName, question);

  const systemInstruction = `Bạn là giảng viên đại học chấm thi vấn đáp chuyên ngành tại Việt Nam.
Nguyên tắc chấm điểm BẮT BUỘC:
1. Chấm theo Ý NGHĨA VẬT LÝ, TOÁN HỌC VÀ LOGIC LẬP TRÌNH, tuyệt đối KHÔNG máy móc so từng chữ.
2. Nếu sinh viên diễn đạt bằng từ đồng nghĩa, gộp công thức trung gian, hoặc viết liền đơn vị — ví dụ đáp án chuẩn ghi "I cực đại = 20 A" mà sinh viên trả lời "I=U/R=20A i đạt giá trị cực đại" hoặc "dòng điện lớn nhất 20 ampe" — thì PHẢI tính là ĐÃ ĐẠT từ khóa đó trong matchedKeywords và KHÔNG được liệt kê vào missingKeywords.
3. Chỉ đưa vào missingKeywords những ý, đại lượng hoặc giá trị số thực sự thiếu hoặc sai về bản chất.
4. Thang điểm tối đa của câu này là ${maxScore} điểm.
5. Trả lời HOÀN TOÀN bằng JSON hợp lệ với đúng các trường:
{
  "verdict": "Đạt tốt" | "Cần bổ sung ý" | "Lạc trọng tâm",
  "score": number (trong khoảng 0..${maxScore}),
  "matchedKeywords": string[],
  "missingKeywords": string[],
  "examinerFeedback": string,
  "suggestedFollowUp": string,
  "improvedSample": string
}`;

  const evalPrompt = `Môn học: ${courseName || 'Chưa rõ'}
Thang điểm tối đa: ${maxScore} điểm
Câu hỏi thi vấn đáp: ${question}
Dàn ý chuẩn cần đạt: ${modelAnswerOutline.join(' | ')}
Danh sách ý/từ khóa cốt lõi cần kiểm tra theo ngữ nghĩa: ${mandatoryKeywords.join(' ; ')}
Bẫy cần tránh: ${commonTrap}

Câu trả lời của sinh viên:
"""
${studentAnswerText}
"""

Hãy phân tích lập luận và đáp số của sinh viên, chấm điểm trên thang ${maxScore} và nhận xét thẳng thắn, dễ hiểu như giảng viên hỏi thi vấn đáp thực tế.`;

  const geminiKey = resolveGeminiApiKey();
  if (geminiKey) {
    try {
      const evaluation = await getGeminiClient().interactions.create({
        model: 'gemini-4-hydrogen',
        system_instruction: systemInstruction,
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
              score: { type: 'number' },
              matchedKeywords: { type: 'array', items: { type: 'string' } },
              missingKeywords: { type: 'array', items: { type: 'string' } },
              examinerFeedback: { type: 'string' },
              suggestedFollowUp: { type: 'string' },
              improvedSample: { type: 'string' },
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

      const parsed = JSON.parse((evaluation.output_text || '').trim()) as Partial<OralEvaluationResult>;
      return normalizeParsedEval(parsed, studentAnswerText, maxScore);
    } catch (err) {
      console.error('Gemini oral eval failed, trying next engine:', err);
    }
  }

  if (resolveGroqApiKey()) {
    try {
      const rawJson = await callGroqChat(systemInstruction, evalPrompt, true);
      const parsed = JSON.parse(rawJson) as Partial<OralEvaluationResult>;
      return normalizeParsedEval(parsed, studentAnswerText, maxScore);
    } catch (err) {
      console.error('Groq oral eval failed, falling back to local evaluator:', err);
    }
  }

  return evaluateOralAnswerFree({
    question,
    difficulty: input.difficulty,
    courseName,
    modelAnswerOutline,
    mandatoryKeywords,
    commonTrap,
    studentAnswerText,
  });
}

function normalizeParsedEval(
  parsed: Partial<OralEvaluationResult>,
  studentAnswerText: string,
  maxScore: number
): OralEvaluationResult {
  const step = maxScore <= 2 ? 4 : 2;
  const rawScore = typeof parsed.score === 'number' ? parsed.score : maxScore * 0.7;
  const clampedScore = Math.round(Math.max(0, Math.min(maxScore, rawScore)) * step) / step;
  const scoreOutOfTen = Math.round(((clampedScore / maxScore) * 10) * 2) / 2;
  const verdict: OralEvaluationResult['verdict'] =
    parsed.verdict === 'Đạt tốt' ||
    parsed.verdict === 'Cần bổ sung ý' ||
    parsed.verdict === 'Lạc trọng tâm'
      ? parsed.verdict
      : clampedScore / maxScore >= 0.7
        ? 'Đạt tốt'
        : clampedScore / maxScore >= 0.35
          ? 'Cần bổ sung ý'
          : 'Lạc trọng tâm';

  return {
    transcribedAnswer: studentAnswerText,
    verdict,
    score: clampedScore,
    maxScore,
    scoreOutOfTen,
    matchedKeywords: Array.isArray(parsed.matchedKeywords) ? parsed.matchedKeywords : [],
    missingKeywords: Array.isArray(parsed.missingKeywords) ? parsed.missingKeywords : [],
    examinerFeedback:
      typeof parsed.examinerFeedback === 'string' && parsed.examinerFeedback.trim()
        ? parsed.examinerFeedback.trim()
        : 'Đã ghi nhận phần trình bày của bạn.',
    suggestedFollowUp:
      typeof parsed.suggestedFollowUp === 'string' && parsed.suggestedFollowUp.trim()
        ? parsed.suggestedFollowUp.trim()
        : 'Hãy giải thích ngắn gọn ý nghĩa thực tế của kết quả vừa tính được.',
    improvedSample:
      typeof parsed.improvedSample === 'string' && parsed.improvedSample.trim()
        ? parsed.improvedSample.trim()
        : '',
  };
}

export async function answerAiChatWithBestEngine(body: AiChatRequestBody): Promise<string> {
  const {
    session,
    userMessage = '',
    history = [],
    focusedQuestion,
    latestEvaluation,
    studentDraftAnswer,
  } = body;

  if (!session || !userMessage.trim()) {
    throw new Error('MISSING_CHAT_INPUT');
  }

  const compactSlides = session.slideNotes
    .slice(0, 24)
    .map(
      (s) =>
        `[${s.slideNumber}] ${s.title}: ${s.keyPoints.join(' | ')}${
          s.formulasOrTerms.length > 0 ? ` (Công thức: ${s.formulasOrTerms.join(', ')})` : ''
        }${s.lecturerAddition ? ` (GV thêm: ${s.lecturerAddition})` : ''}`
    )
    .join('\n');

  const compactQuestions = session.oralExamTips.predictedQuestions
    .slice(0, 15)
    .map((q) => `- ${q.question} => Ý chính: ${q.modelAnswerOutline.join(' ; ')}`)
    .join('\n');

  const focusBlock = focusedQuestion
    ? `\n--- CÂU HỎI VẤN ĐÁP ĐANG LUYỆN ---\nCâu hỏi: ${focusedQuestion.question}\nDàn ý chuẩn: ${focusedQuestion.modelAnswerOutline.join(' | ')}\nTừ khóa bắt buộc: ${focusedQuestion.mandatoryKeywords.join(', ')}\nBẫy: ${focusedQuestion.commonTrap}${
        focusedQuestion.codeExample ? `\nCode C tham khảo:\n${focusedQuestion.codeExample}` : ''
      }${
        studentDraftAnswer ? `\nBài làm hiện tại của sinh viên: ${studentDraftAnswer}` : ''
      }${
        latestEvaluation
          ? `\nKết quả chấm gần nhất: ${latestEvaluation.score ?? ''}/${latestEvaluation.maxScore ?? ''} (${latestEvaluation.verdict}) - ${latestEvaluation.examinerFeedback}`
          : ''
      }`
    : '';

  const historyText = history
    .slice(-8)
    .map((h) => `${h.role === 'user' ? 'Sinh viên' : 'Trợ giảng AI'}: ${h.content}`)
    .join('\n');

  const systemInstruction = `Bạn là trợ giảng đại học thông minh, tận tâm giúp sinh viên Việt Nam hiểu sâu bản chất và ôn thi vấn đáp điểm cao.
Nguyên tắc trả lời:
1. Trả lời TRỰC TIẾP đúng trọng tâm câu sinh viên hỏi — KHÔNG lặp lại nguyên văn cả slide dài dòng nếu sinh viên chỉ hỏi "tại sao", "khác gì", "bước này tính sao" hoặc hỏi về bài làm của họ.
2. Giải thích rõ bản chất vật lý/toán học/lập trình, có thể lấy ví dụ minh họa ngắn gọn dễ hiểu và đối chiếu với tài liệu môn học bên dưới.
3. Nếu sinh viên đang hỏi về câu vấn đáp hoặc bài làm của họ, hãy nhận xét cụ thể chỗ đúng, chỗ thiếu/sai và gợi ý cách nói gãy gọn trong 30 giây trước hội đồng.
4. Viết tiếng Việt tự nhiên, mạch lạc, rõ ràng.`;

  const chatPrompt = `Môn học: ${session.courseName}
Bài học: ${session.sessionTitle}
Tóm tắt: ${session.summary}

--- NỘI DUNG SLIDE & CÔNG THỨC ---
${compactSlides}

--- CÂU HỎI VẤN ĐÁP TRONG BÀI ---
${compactQuestions}
${focusBlock}
${historyText ? `\n--- LỊCH SỬ TRAO ĐỔI ---\n${historyText}` : ''}

Sinh viên hỏi: ${userMessage.trim()}`;

  if (resolveGeminiApiKey()) {
    try {
      const interaction = await getGeminiClient().interactions.create({
        model: 'gemini-4-hydrogen',
        system_instruction: systemInstruction,
        input: chatPrompt,
        store: false,
      });
      const reply = (interaction.output_text || '').trim();
      if (reply) return reply;
    } catch (err) {
      console.error('Gemini AI chat failed, trying next engine:', err);
    }
  }

  if (resolveGroqApiKey()) {
    try {
      return await callGroqChat(systemInstruction, chatPrompt, false);
    } catch (err) {
      console.error('Groq AI chat failed, falling back to local assistant:', err);
    }
  }

  return answerLectureQuestionFree({
    session,
    userMessage,
    history,
    focusedQuestion,
    latestEvaluation,
    studentDraftAnswer,
  });
}
