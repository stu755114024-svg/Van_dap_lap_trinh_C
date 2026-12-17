import type {
  LectureSession,
  OralEvaluationResult,
  PredictedQuestion,
} from '../types/lecture.ts';

export interface AiChatHistoryTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface LectureChatContext {
  session: LectureSession;
  userMessage: string;
  history?: AiChatHistoryTurn[];
  focusedQuestion?: PredictedQuestion;
  latestEvaluation?: OralEvaluationResult | null;
  studentDraftAnswer?: string;
}

const STOPWORDS = new Set([
  'la',
  'cua',
  'va',
  'thi',
  'ma',
  'co',
  'duoc',
  'trong',
  'voi',
  'khi',
  'neu',
  'de',
  'cho',
  'vao',
  'ra',
  'tu',
  'tren',
  'duoi',
  'mot',
  'cac',
  'nhung',
  'nay',
  'do',
  'em',
  'minh',
  'ban',
  'toi',
  'ai',
  'oi',
  'nha',
  'nhe',
  'giup',
  'hoi',
  've',
  'sao',
  'the',
  'nao',
  'gi',
  'khong',
  'duoc',
  'chua',
  'da',
  'dang',
  'se',
  'hay',
  'tai',
  'vi',
  'roi',
  'lam',
  'phan',
  'cau',
  'nay',
  'kia',
  'day',
]);

function stripDiacritics(input: string): string {
  return input
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function normalizeQuery(input: string): string {
  return stripDiacritics(input)
    .toLowerCase()
    .replace(/√\s*\(?\s*2\s*\)?/g, ' can 2 ')
    .replace(/√\s*\(?\s*3\s*\)?/g, ' can 3 ')
    .replace(/√/g, ' can ')
    .replace(/φ|Φ/g, ' phi ')
    .replace(/ψ/g, ' psi ')
    .replace(/ω/g, ' omega ')
    .replace(/Ω/g, ' om ')
    .replace(/π/g, ' pi ')
    .replace(/∠/g, ' goc ')
    .replace(/Δ/g, ' delta ')
    .replace(/μ/g, ' micro ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTokens(input: string): string[] {
  const norm = normalizeQuery(input);
  const matches = norm.match(/[a-z0-9._+\-/*=<>]+/g) || [];
  const unique = new Set<string>();
  for (const m of matches) {
    const clean = m.replace(/^[.,;:()[\]{}'"]+|[.,;:()[\]{}'"]+$/g, '');
    if (!clean || STOPWORDS.has(clean)) continue;
    unique.add(clean);
  }
  return Array.from(unique);
}

interface SearchHit {
  score: number;
  kind: 'slide' | 'section' | 'question' | 'emphasis' | 'trap';
  heading: string;
  body: string;
}

function scoreOverlap(queryTokens: string[], fullNormQuery: string, targetText: string): number {
  const normTarget = normalizeQuery(targetText);
  if (!normTarget) return 0;

  let score = 0;
  for (const tok of queryTokens) {
    if (tok.length <= 1) continue;
    if (normTarget.includes(tok)) {
      score += /^\d+$/.test(tok) ? 3.5 : 2;
    }
  }

  // Boost explicit references like "bai 7", "de 15", "slide 03", "lenh 2"
  const refMatches = fullNormQuery.match(/(?:bai|de|slide|lenh|cau|chu de)\s*\d+/g) || [];
  for (const ref of refMatches) {
    const compactRef = ref.replace(/\s+/g, ' ');
    const num = compactRef.match(/\d+/)?.[0];
    if (normTarget.includes(compactRef) || (num && normTarget.includes(`0${num}`))) {
      score += 12;
    }
  }

  return score;
}

export function answerLectureQuestionFree(ctx: LectureChatContext): string {
  const { session, userMessage, history = [], focusedQuestion, latestEvaluation, studentDraftAnswer } = ctx;
  const rawQuery = userMessage.trim();
  if (!rawQuery) {
    return 'Bạn hãy nhập thắc mắc về bài giảng, công thức, code hoặc câu hỏi vấn đáp hiện tại để mình giải đáp ngay nhé.';
  }

  const normQuery = normalizeQuery(rawQuery);
  const previousUserTurns = history
    .filter((h) => h.role === 'user')
    .slice(-2)
    .map((h) => h.content)
    .join(' ');
  const isShortFollowUp = extractTokens(rawQuery).length <= 3 && previousUserTurns.length > 0;
  const effectiveQuery = isShortFollowUp ? `${previousUserTurns} ${rawQuery}` : rawQuery;
  const effectiveNorm = normalizeQuery(effectiveQuery);
  const tokens = extractTokens(effectiveQuery);

  // 1. Check intent signals
  const asksSummary =
    /tom tat|tong ket|trong tam|on nhanh|cot loi|khai quat/.test(normQuery);
  const asksTrapOrTips =
    /bay|luu y|hoi xoáy|hoi xoay|tru diem|meo|bi quyet|trinh bay|mac loi|nham/.test(normQuery);
  const asksFormulas =
    /cong thuc|ki hieu|ky hieu|cu phap|code|ham|tinh|vi sao|tai sao|giai thich|huong dan|cach giai|buoc/.test(
      normQuery
    );
  const asksCurrentQuestion =
    Boolean(focusedQuestion) &&
    (/cau nay|cau hien tai|tra loi|dan y|tu khoa|bai nay|bai lam|thieu y|chua dat|sua giup|cai thien|30 giay|vi du/.test(
      normQuery
    ) ||
      tokens.length <= 4);

  // 2. If inside OralPracticeView and user asks directly about the current question or their attempt
  if (focusedQuestion && asksCurrentQuestion) {
    const parts: string[] = [];
    parts.push(`Với câu hỏi đang luyện ("${focusedQuestion.question}"), bạn bám theo các ý cốt lõi sau:`);

    if (latestEvaluation) {
      const scoreText =
        latestEvaluation.score !== undefined && latestEvaluation.maxScore !== undefined
          ? `${latestEvaluation.score}/${latestEvaluation.maxScore} điểm`
          : '';
      parts.push(
        `• Nhận xét từ bài trả lời gần nhất của bạn${scoreText ? ` (${scoreText})` : ''}: ${latestEvaluation.examinerFeedback}`
      );
      if (latestEvaluation.missingKeywords.length > 0) {
        parts.push(
          `• Từ khóa bạn đang thiếu cần bổ sung ngay: ${latestEvaluation.missingKeywords.join(', ')}.`
        );
      }
    } else if (studentDraftAnswer?.trim()) {
      parts.push(
        `• Về phần bạn đang gõ ("${studentDraftAnswer.trim().slice(0, 140)}${studentDraftAnswer.trim().length > 140 ? '…' : ''}"), hãy đối chiếu xem đã đủ các từ khóa bắt buộc chưa: ${focusedQuestion.mandatoryKeywords.join(', ')}.`
      );
    }

    if (asksTrapOrTips) {
      parts.push(`• Bẫy cần tránh ở câu này: ${focusedQuestion.commonTrap}`);
      if (session.oralExamTips.deliveryTips.length > 0) {
        parts.push(`• Mẹo trình bày trước hội đồng: ${session.oralExamTips.deliveryTips[0]}`);
      }
    } else {
      parts.push(
        `• Dàn ý chuẩn từng bước:\n  - ${focusedQuestion.modelAnswerOutline.join('\n  - ')}`
      );
      parts.push(`• Từ khóa ghi điểm: ${focusedQuestion.mandatoryKeywords.join(' · ')}`);
      parts.push(`• Bẫy hay mất điểm: ${focusedQuestion.commonTrap}`);
    }

    if (normQuery.includes('30 giay') || normQuery.includes('dien dat') || normQuery.includes('noi mau')) {
      const sample = focusedQuestion.modelAnswerOutline
        .map((s) => s.trim().replace(/\.$/, ''))
        .join('; tiếp theo ');
      parts.push(`• Gợi ý cách nói trôi chảy trong 30 giây: "Thưa thầy/cô, ${sample}."`);
    }

    return parts.join('\n\n');
  }

  // 3. Summary intent at session level
  if (asksSummary && !/bai \d+|de \d+|slide \d+/.test(normQuery)) {
    const topEmphasis = session.oralExamTips.emphasizedPoints
      .slice(0, 3)
      .map((e) => `- ${e.topic}: ${e.whatLecturerSaid}`)
      .join('\n');
    const topTraps = session.oralExamTips.trapWarnings
      .slice(0, 3)
      .map((t) => `- ${t.mistake} → ${t.howToAvoid}`)
      .join('\n');

    return [
      `Tóm tắt trọng tâm buổi "${session.sessionTitle}" (${session.courseName}):\n${session.summary}`,
      topEmphasis ? `Điểm giảng viên nhấn mạnh nhất:\n${topEmphasis}` : '',
      topTraps ? `Các bẫy hay bị trừ điểm:\n${topTraps}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');
  }

  // 4. General trap / exam tips intent
  if (asksTrapOrTips && !/bai \d+|de \d+|slide \d+/.test(normQuery) && tokens.length <= 5) {
    const traps = session.oralExamTips.trapWarnings
      .slice(0, 4)
      .map((t, i) => `${i + 1}. ${t.mistake}\n   → Cách tránh: ${t.howToAvoid}`)
      .join('\n');
    const tips = session.oralExamTips.deliveryTips
      .slice(0, 4)
      .map((tip) => `- ${tip}`)
      .join('\n');

    return [
      traps ? `Những lỗi dễ mất điểm khi vấn đáp môn ${session.courseName}:\n${traps}` : '',
      tips ? `Mẹo trình bày ăn điểm:\n${tips}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');
  }

  // 5. Retrieve top matching artifacts across the entire lecture session
  const candidates: SearchHit[] = [];

  for (const slide of session.slideNotes) {
    const text = `${slide.slideNumber} ${slide.title} ${slide.keyPoints.join(' ')} ${slide.formulasOrTerms.join(' ')} ${slide.lecturerAddition}`;
    const score = scoreOverlap(tokens, effectiveNorm, text) + (asksFormulas && slide.formulasOrTerms.length > 0 ? 1 : 0);
    if (score > 0) {
      const formulasLine =
        slide.formulasOrTerms.length > 0
          ? `\n  Công thức / thuật ngữ: ${slide.formulasOrTerms.join(' · ')}`
          : '';
      const addLine = slide.lecturerAddition
        ? `\n  Lưu ý giảng viên: ${slide.lecturerAddition}`
        : '';
      candidates.push({
        score,
        kind: 'slide',
        heading: `[${slide.slideNumber}] ${slide.title}`,
        body: `- ${slide.keyPoints.join('\n- ')}${formulasLine}${addLine}`,
      });
    }
  }

  for (const q of session.oralExamTips.predictedQuestions) {
    const text = `${q.question} ${q.modelAnswerOutline.join(' ')} ${q.mandatoryKeywords.join(' ')} ${q.commonTrap}`;
    const score = scoreOverlap(tokens, effectiveNorm, text) + (focusedQuestion?.id === q.id ? 6 : 0);
    if (score > 0) {
      candidates.push({
        score,
        kind: 'question',
        heading: `Câu hỏi vấn đáp liên quan: ${q.question}`,
        body: `- Dàn ý chuẩn: ${q.modelAnswerOutline.join(' → ')}\n- Từ khóa bắt buộc: ${q.mandatoryKeywords.join(', ')}\n- Bẫy cần tránh: ${q.commonTrap}`,
      });
    }
  }

  for (const sec of session.cleanedLectureNotes) {
    const text = `${sec.sectionTitle} ${sec.content} ${sec.emphasisNote || ''}`;
    const score = scoreOverlap(tokens, effectiveNorm, text);
    if (score > 0) {
      candidates.push({
        score,
        kind: 'section',
        heading: `Lời giảng — ${sec.sectionTitle}`,
        body: `${sec.content}${sec.emphasisNote ? `\n  Nhấn mạnh: ${sec.emphasisNote}` : ''}`,
      });
    }
  }

  for (const ep of session.oralExamTips.emphasizedPoints) {
    const text = `${ep.topic} ${ep.whatLecturerSaid} ${ep.whyItMatters}`;
    const score = scoreOverlap(tokens, effectiveNorm, text);
    if (score > 0) {
      candidates.push({
        score,
        kind: 'emphasis',
        heading: `Điểm nhấn mạnh — ${ep.topic}`,
        body: `${ep.whatLecturerSaid} (${ep.whyItMatters})`,
      });
    }
  }

  for (const trap of session.oralExamTips.trapWarnings) {
    const text = `${trap.mistake} ${trap.howToAvoid}`;
    const score = scoreOverlap(tokens, effectiveNorm, text);
    if (score > 0) {
      candidates.push({
        score,
        kind: 'trap',
        heading: `Bẫy thường gặp — ${trap.mistake}`,
        body: `Cách khắc phục: ${trap.howToAvoid}`,
      });
    }
  }

  candidates.sort((a, b) => b.score - a.score);
  const topHits = candidates.slice(0, 3);

  if (topHits.length === 0) {
    const sampleTopics = session.slideNotes
      .slice(0, 4)
      .map((s) => `${s.slideNumber}: ${s.title}`)
      .join('; ');
    return [
      `Mình chưa tìm thấy từ khóa trùng khớp trực tiếp trong bài "${session.sessionTitle}".`,
      focusedQuestion
        ? `Nếu bạn đang hỏi về câu hiện tại ("${focusedQuestion.question}"), bạn có thể hỏi: "Giải thích dàn ý câu này", "Chỉ bẫy thường gặp" hoặc "Gợi ý cách nói trong 30 giây".`
        : `Bạn có thể hỏi cụ thể theo tên bài/đề/slide (ví dụ: ${sampleTopics || session.summary}) hoặc hỏi về công thức, từ khóa bắt buộc và lỗi hay mất điểm.`,
    ].join('\n\n');
  }

  const formattedHits = topHits
    .map((hit) => `▸ ${hit.heading}\n${hit.body}`)
    .join('\n\n');

  return `Dựa trên tài liệu "${session.sessionTitle}", đây là phần giải đáp liên quan nhất tới câu hỏi của bạn:\n\n${formattedHits}`;
}
