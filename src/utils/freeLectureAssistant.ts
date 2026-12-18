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
  'kia',
  'day',
  'biet',
  'noi',
  'hieu',
  'giai',
  'thich',
  'nhu',
  'vay',
  'luon',
  'duoc',
  'cai',
  'chut',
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
    .replace(/cosφ/g, ' cosphi ')
    .replace(/cos\s*phi/g, ' cosphi ')
    .replace(/(\d),(\d)/g, '$1.$2')
    .replace(/([=+\-*/<>()[\]{},;:])/g, ' $1 ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTokens(input: string): string[] {
  const norm = normalizeQuery(input);
  const matches = norm.match(/[a-z0-9.]+/g) || [];
  const unique = new Set<string>();
  for (const m of matches) {
    if (!m || STOPWORDS.has(m)) continue;
    unique.add(m);
  }
  return Array.from(unique);
}

function extractBigrams(tokens: string[]): string[] {
  const out: string[] = [];
  for (let i = 0; i < tokens.length - 1; i++) {
    out.push(`${tokens[i]} ${tokens[i + 1]}`);
  }
  return out;
}

interface KnowledgeUnit {
  sourceLabel: string;
  text: string;
  normText: string;
  tokens: Set<string>;
  kind: 'slide' | 'section' | 'question' | 'emphasis' | 'trap' | 'transcript';
  focusBoost: number;
}

function splitSentences(raw: string): string[] {
  return raw
    .split(/\n+|(?<=[.;!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 12);
}

function buildKnowledgeUnits(
  session: LectureSession,
  focusedQuestion?: PredictedQuestion
): KnowledgeUnit[] {
  const units: KnowledgeUnit[] = [];
  const pushUnit = (
    sourceLabel: string,
    text: string,
    kind: KnowledgeUnit['kind'],
    focusBoost = 0
  ) => {
    const clean = text.trim();
    if (clean.length < 8) return;
    const normText = normalizeQuery(clean);
    units.push({
      sourceLabel,
      text: clean,
      normText,
      tokens: new Set(extractTokens(clean)),
      kind,
      focusBoost,
    });
  };

  for (const q of session.oralExamTips.predictedQuestions) {
    const isFocused = focusedQuestion?.id === q.id;
    const boost = isFocused ? 3 : 0;
    for (const step of q.modelAnswerOutline) {
      pushUnit(q.question, step, 'question', boost);
    }
    if (q.commonTrap) {
      pushUnit(`Lưu ý bẫy (${q.question})`, q.commonTrap, 'trap', boost);
    }
  }

  for (const slide of session.slideNotes) {
    const label = `${slide.slideNumber} — ${slide.title}`;
    for (const pt of slide.keyPoints) {
      pushUnit(label, pt, 'slide');
    }
    if (slide.lecturerAddition) {
      pushUnit(`${label} (GV dặn thêm)`, slide.lecturerAddition, 'emphasis');
    }
    if (slide.formulasOrTerms.length > 0) {
      pushUnit(`${label} (Công thức)`, slide.formulasOrTerms.join(' · '), 'slide');
    }
  }

  for (const sec of session.cleanedLectureNotes) {
    for (const sent of splitSentences(sec.content)) {
      pushUnit(sec.sectionTitle, sent, 'section');
    }
    if (sec.emphasisNote) {
      pushUnit(`${sec.sectionTitle} (Nhấn mạnh)`, sec.emphasisNote, 'emphasis');
    }
  }

  for (const ep of session.oralExamTips.emphasizedPoints) {
    pushUnit(
      `Trọng tâm: ${ep.topic}`,
      `${ep.whatLecturerSaid} (${ep.whyItMatters})`,
      'emphasis'
    );
  }

  for (const trap of session.oralExamTips.trapWarnings) {
    pushUnit(`Lỗi hay mất điểm`, `${trap.mistake} → Cách tránh: ${trap.howToAvoid}`, 'trap');
  }

  if (session.rawTranscript) {
    for (const sent of splitSentences(session.rawTranscript)) {
      pushUnit('Lời giảng chi tiết', sent, 'transcript');
    }
  }

  return units;
}

function jaccardOverlap(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const t of a) {
    if (b.has(t)) inter++;
  }
  return inter / Math.min(a.size, b.size);
}

export function answerLectureQuestionFree(ctx: LectureChatContext): string {
  const { session, userMessage, history = [], focusedQuestion, latestEvaluation, studentDraftAnswer } =
    ctx;
  const rawQuery = userMessage.trim();
  if (!rawQuery) {
    return 'Bạn hãy nhập thắc mắc về bài giảng, công thức, code hoặc câu hỏi vấn đáp hiện tại để mình giải đáp ngay nhé.';
  }

  const normQuery = normalizeQuery(rawQuery);
  const rawTokens = extractTokens(rawQuery);
  const previousUserTurns = history
    .filter((h) => h.role === 'user')
    .slice(-2)
    .map((h) => h.content)
    .join(' ');
  const isShortFollowUp = rawTokens.length <= 2 && previousUserTurns.length > 0;
  const effectiveQuery = isShortFollowUp ? `${previousUserTurns} ${rawQuery}` : rawQuery;
  const effectiveNorm = normalizeQuery(effectiveQuery);
  const tokens = extractTokens(effectiveQuery);
  const bigrams = extractBigrams(tokens);

  // 1. Feedback / self-review questions about the student's own answer
  const asksAboutOwnAttempt =
    Boolean(focusedQuestion) &&
    /bai lam|cua toi|cua minh|cua em|thieu gi|sai o dau|tai sao thieu|vi sao thieu|sua giup|cham lai|nhan xet/.test(
      normQuery
    );

  if (focusedQuestion && asksAboutOwnAttempt) {
    const lines: string[] = [];
    if (latestEvaluation) {
      const scoreLabel =
        latestEvaluation.score !== undefined && latestEvaluation.maxScore !== undefined
          ? `${latestEvaluation.score}/${latestEvaluation.maxScore} điểm`
          : '';
      lines.push(
        `Về phần trả lời vừa rồi của bạn${scoreLabel ? ` (${scoreLabel} — ${latestEvaluation.verdict})` : ''}:`
      );
      if (latestEvaluation.matchedKeywords.length > 0) {
        lines.push(`• Ý bạn đã làm đúng: ${latestEvaluation.matchedKeywords.join(', ')}.`);
      }
      if (latestEvaluation.missingKeywords.length > 0) {
        lines.push(
          `• Ý còn thiếu để đạt điểm tối đa: ${latestEvaluation.missingKeywords.join(', ')}.`
        );
      } else {
        lines.push('• Bạn đã chạm đủ toàn bộ các từ khóa cốt lõi của câu hỏi này.');
      }
      lines.push(
        `• Bạn có thể nói trọn vẹn theo dàn ý mẫu: "${focusedQuestion.modelAnswerOutline.join(' ')}"`
      );
    } else if (studentDraftAnswer?.trim()) {
      lines.push(
        `Đối chiếu nháp của bạn ("${studentDraftAnswer.trim()}") với đáp án chuẩn, hãy kiểm tra xem đã nêu đủ các ý sau chưa:`
      );
      lines.push(`- Từ khóa ghi điểm: ${focusedQuestion.mandatoryKeywords.join(', ')}`);
      lines.push(`- Tránh bẫy: ${focusedQuestion.commonTrap}`);
    } else {
      lines.push(
        `Bạn chưa gõ hoặc bấm chấm câu trả lời cho câu này. Hãy nhập thử ý hiểu của bạn rồi bấm chấm, hoặc hỏi cụ thể phần bạn còn vướng trong câu "${focusedQuestion.question}".`
      );
    }
    return lines.join('\n\n');
  }

  // 2. Explicit request for the outline / 30-second sample of the active question
  const asksOutlineOrSample =
    Boolean(focusedQuestion) &&
    /dan y|30 giay|noi mau|cach noi|goi y tra loi|cau nay tra loi sao|tu khoa/.test(normQuery);

  if (focusedQuestion && asksOutlineOrSample) {
    const sample = focusedQuestion.modelAnswerOutline
      .map((s) => s.trim().replace(/\.$/, ''))
      .join('; tiếp theo ');
    return [
      `Dàn ý trả lời gãy gọn cho câu "${focusedQuestion.question}":`,
      `• Các bước cần nêu:\n  - ${focusedQuestion.modelAnswerOutline.join('\n  - ')}`,
      `• Từ khóa ghi điểm: ${focusedQuestion.mandatoryKeywords.join(' · ')}`,
      `• Bẫy cần tránh: ${focusedQuestion.commonTrap}`,
      `• Cách nói mẫu trong 30 giây: "Thưa thầy/cô, ${sample}."`,
    ].join('\n\n');
  }

  // 3. Summary intent
  if (/tom tat|tong ket|trong tam|on nhanh|khai quat/.test(normQuery) && !/bai \d+|de \d+/.test(normQuery)) {
    const topEmphasis = session.oralExamTips.emphasizedPoints
      .slice(0, 3)
      .map((e) => `- ${e.topic}: ${e.whatLecturerSaid}`)
      .join('\n');
    return [
      `Tóm tắt trọng tâm "${session.sessionTitle}":\n${session.summary}`,
      topEmphasis ? `Điểm giảng viên nhấn mạnh:\n${topEmphasis}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');
  }

  // 4. Sentence-level semantic retrieval answering WHY / HOW / COMPARE / FORMULA
  const asksWhy = /tai sao|vi sao|do dau|nguyen ly|ban chat|giai thich|y nghia/.test(normQuery);
  const asksCompare = /khac nhau|khac gi|phan biet|so sanh|hon nhau|nguoc/.test(normQuery);
  const asksFormula = /cong thuc|tinh|bao nhieu|bang may|cu phap|viet/.test(normQuery);
  const asksTrap = /bay|sai|nham|tru diem|meo|luu y/.test(normQuery);

  const explicitRefs = effectiveNorm.match(/(?:bai|de|slide|lenh|chu de)\s*\d+/g) || [];
  const units = buildKnowledgeUnits(session, focusedQuestion);

  const scored = units
    .map((u) => {
      let score = 0;

      // Exact unigram matches
      for (const tok of tokens) {
        if (tok.length <= 1) continue;
        if (u.tokens.has(tok)) {
          score += /^\d+(\.\d+)?$/.test(tok) ? 4 : 2.6;
        } else if (tok.length >= 4 && u.normText.includes(tok)) {
          score += 1.8;
        }
      }

      // Bigram boosts (catches exact concepts like "cam khang", "cong huong", "lien hop", "con tro")
      for (const bg of bigrams) {
        if (u.normText.includes(bg)) {
          score += 5;
        }
      }

      // Explicit references like "bai 1", "de 39", "lenh 3"
      for (const ref of explicitRefs) {
        const compact = ref.replace(/\s+/g, ' ');
        const num = compact.match(/\d+/)?.[0];
        const normLabel = normalizeQuery(u.sourceLabel);
        if (normLabel.includes(compact) || u.normText.includes(compact)) {
          score += 12;
        } else if (num && (normLabel.includes(`0${num}`) || normLabel.includes(` ${num}`))) {
          score += 4;
        }
      }

      // Question intent alignment
      if (score > 0) {
        if (
          asksWhy &&
          /(?:vi |do |nen |boi |ban chat|giai thich|suy ra|=>|nguoc dau|nguoc chieu|triet tieu|ti le)/.test(
            u.normText
          )
        ) {
          score += 4.5;
        }
        if (
          asksCompare &&
          /(?:vs|khac|trong khi|con |nguoc lai|rieng|chung)/.test(u.normText)
        ) {
          score += 4.5;
        }
        if (asksFormula && (u.normText.includes('=') || u.sourceLabel.includes('Công thức'))) {
          score += 3.5;
        }
        if (asksTrap && (u.kind === 'trap' || u.kind === 'emphasis')) {
          score += 4;
        }
        if (explicitRefs.length === 0) {
          score += u.focusBoost;
        }
      }

      return { unit: u, score };
    })
    .filter((item) => item.score >= 4)
    .sort((a, b) => b.score - a.score);

  // Deduplicate near-identical facts
  const selected: Array<{ unit: KnowledgeUnit; score: number }> = [];
  for (const cand of scored) {
    const duplicate = selected.some(
      (picked) => jaccardOverlap(picked.unit.tokens, cand.unit.tokens) >= 0.68
    );
    if (!duplicate) {
      selected.push(cand);
    }
    if (selected.length >= 4) break;
  }

  if (selected.length === 0) {
    return [
      `Hiện trợ lý đang chạy ở chế độ tra cứu ngoại tuyến trên tài liệu "${session.sessionTitle}" và chưa thấy câu giải thích khớp trực tiếp với thắc mắc "${rawQuery}".`,
      'Bạn có thể đặt câu hỏi gắn với tên bài/đề hoặc khái niệm cụ thể trong bài (ví dụ: "Bài 1 cộng hưởng điện áp", "so sánh struct và union", "tại sao dùng nhân liên hợp"). Để AI tự suy luận và giải đáp linh hoạt mọi câu hỏi mở bên ngoài slide, bạn chỉ cần thêm khóa API miễn phí (GROQ_API_KEY hoặc GEMINI_API_KEY) vào biến môi trường trên Vercel.',
    ].join('\n\n');
  }

  const lines = selected.map(
    ({ unit }) => `• [${unit.sourceLabel}]\n  ${unit.text}`
  );

  return `Dưới đây là phần giải thích sát nhất với câu hỏi của bạn trong tài liệu "${session.sessionTitle}":\n\n${lines.join('\n\n')}`;
}
