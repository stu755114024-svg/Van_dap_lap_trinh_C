import type { OralDifficulty, OralEvaluationResult } from '../types/lecture.ts';

export interface FreeEvaluationInput {
  question: string;
  difficulty?: OralDifficulty;
  modelAnswerOutline: string[];
  mandatoryKeywords: string[];
  commonTrap: string;
  studentAnswerText: string;
  courseName?: string;
}

const VIETNAMESE_STOPWORDS = new Set([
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
  'thua',
  'co',
  'thay',
  'em',
  'xin',
  'trinh',
  'bay',
  'bai',
  'toan',
  'cau',
  'hoi',
  'ta',
  'se',
  'su',
  'dung',
  'nhu',
  'sau',
  'theo',
  've',
  'hoac',
  'hay',
  'nen',
  'phai',
  'can',
  'tai',
  'vi',
  'boi',
  'roi',
  'moi',
  'cung',
  'nhieu',
  'it',
  'hon',
  'nhat',
  'rat',
  'khong',
  'chua',
  'da',
  'dang',
  'dat',
  'gia',
  'tri',
  'muc',
  'do',
  'bang',
  'thanh',
  'phan',
]);

// Spoken / keyboard / math phrasing synonyms mapped to canonical normalized terms
const SPOKEN_REPLACEMENTS: Array<[RegExp, string]> = [
  [/√\s*\(?\s*2\s*\)?/g, ' can 2 '],
  [/√\s*\(?\s*3\s*\)?/g, ' can 3 '],
  [/√/g, ' can '],
  [/can\s+bac\s+(?:hai|2)\s+cua\s+2/g, ' can 2 '],
  [/can\s+bac\s+(?:hai|2)\s+cua\s+3/g, ' can 3 '],
  [/sqrt\s*\(\s*2\s*\)/g, ' can 2 '],
  [/sqrt\s*\(\s*3\s*\)/g, ' can 3 '],
  [/φ/g, ' phi '],
  [/Φ/g, ' phi '],
  [/ψ/g, ' psi '],
  [/ω/g, ' omega '],
  [/Ω/g, ' om '],
  [/\bohms?\b/g, ' om '],
  [/\bampe(?:re)?s?\b/g, ' a '],
  [/\bvons?\b|\bvolts?\b/g, ' v '],
  [/\bwatts?\b|\boat\b/g, ' w '],
  [/\bhertz\b/g, ' hz '],
  [/π/g, ' pi '],
  [/∠/g, ' goc '],
  [/°/g, ' do '],
  [/Δ/g, ' delta '],
  [/μf/g, ' uf '],
  [/μ/g, ' micro '],
  [/η/g, ' eta '],
  [/cos\s*\(?\s*phi\s*\)?/g, ' cosphi '],
  [/cosφ/g, ' cosphi '],
  [/tg\s*\(?\s*phi\s*\)?|tan\s*\(?\s*phi\s*\)?/g, ' tgphi '],
  [/tgφ/g, ' tgphi '],
  [/²/g, '^2'],
  [/³/g, '^3'],
  [/⁻¹/g, '^-1'],
  [/×|·/g, '*'],
  [/≥/g, '>='],
  [/≤/g, '<='],
  [/≠/g, '!='],
  [/≈/g, '~='],
  [/→|⇒/g, '->'],
  [/\\0/g, ' nullchar '],
  [/ket thuc chuoi/g, ' nullchar ket thuc chuoi '],
  [/(\d),(\d)/g, '$1.$2'],
  // Vietnamese equivalence & extrema phrasing
  [/\b(?:dat\s+)?(?:gia\s+tri\s+)?(?:cuc\s+dai|lon\s+nhat|toi\s+da|max)\b/g, ' cuc dai '],
  [/\b(?:dat\s+)?(?:gia\s+tri\s+)?(?:cuc\s+tieu|nho\s+nhat|toi\s+thieu|be\s+nhat|min)\b/g, ' cuc tieu '],
  [/\b([a-z])_(max|cucdai)\b/g, ' $1 cuc dai '],
  [/\b([a-z])_(min|cuctieu)\b/g, ' $1 cuc tieu '],
  [/\b([a-z])_res\b/g, ' $1 '],
  [/\bbang\s+khong\b/g, ' = 0 '],
  [/\bbang\s+mot\b/g, ' = 1 '],
  [/\bbang\b/g, ' = '],
  // Separate operators/brackets so glued formulas like `I=U/R=20A` tokenize cleanly
  [/([=+\-*/<>()[\]{},;:])/g, ' $1 '],
  // Separate number + unit (e.g. `20a` -> `20 a`, `61.3hz` -> `61.3 hz`, `6om` -> `6 om`)
  [/(\d+(?:\.\d+)?)\s*(a|v|w|va|var|hz|khz|mhz|om|uf|mh|h|f|s|ms|byte|bytes)\b/g, '$1 $2'],
];

function stripDiacritics(input: string): string {
  return input
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function normalizeForMatch(input: string): string {
  let s = stripDiacritics(input).toLowerCase();
  for (const [pattern, replacement] of SPOKEN_REPLACEMENTS) {
    s = s.replace(pattern, replacement);
  }
  // Collapse `i _ res` / `z _ td` style underscores into readable tokens
  s = s.replace(/_/g, ' ');
  s = s.replace(/\s+/g, ' ').trim();
  return s;
}

function isPureOperator(tok: string): boolean {
  return /^[=+\-*/<>()[\]{},;:!&|^~]+$/.test(tok);
}

function tokenizeMeaningful(input: string, keepOperators = false): string[] {
  const norm = normalizeForMatch(input);
  const rawTokens = norm.match(/[a-z0-9.]+|[=+\-*/<>!&|]+/g) || [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const tok of rawTokens) {
    const clean = tok.replace(/^[.,;:()[\]{}'"]+|[.,;:()[\]{}'"]+$/g, '');
    if (!clean) continue;
    if (!keepOperators && isPureOperator(clean)) continue;
    if (VIETNAMESE_STOPWORDS.has(clean)) continue;
    if (!seen.has(clean)) {
      seen.add(clean);
      out.push(clean);
    }
  }
  return out;
}

function extractNumbers(normalizedText: string): number[] {
  const matches = normalizedText.match(/\b\d+(?:\.\d+)?\b/g) || [];
  return matches.map((m) => Number(m)).filter((n) => Number.isFinite(n));
}

function isNumericTokenMatched(
  numStr: string,
  studentTokens: Set<string>,
  studentNumbers: number[]
): boolean {
  if (studentTokens.has(numStr)) return true;
  const target = Number(numStr);
  if (!Number.isFinite(target)) return false;
  if (target === 0) {
    return studentNumbers.some((n) => n === 0);
  }
  const tolerance = Math.max(0.02, Math.abs(target) * 0.025);
  return studentNumbers.some((n) => Math.abs(n - target) <= tolerance);
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isKeywordMatched(
  keyword: string,
  normalizedStudent: string,
  studentTokens: Set<string>,
  studentNumbers: number[]
): boolean {
  const normKw = normalizeForMatch(keyword);
  if (!normKw) return false;

  // Direct phrase match (respecting word boundaries for very short terms like 'C', 'P', 'Q', 'S', 'I', 'U')
  if (normKw.length <= 2 && /^[a-z0-9]+$/.test(normKw)) {
    const boundaryRe = new RegExp(`(^|[^a-z0-9])${escapeRegExp(normKw)}([^a-z0-9]|$)`, 'i');
    if (boundaryRe.test(normalizedStudent)) return true;
  } else if (normalizedStudent.includes(normKw)) {
    return true;
  }

  // Space-collapsed comparison for formulas like `z = r + j(xl - xc)` vs `z=r+j(xl-xc)`
  const compactStudent = normalizedStudent.replace(/\s+/g, '');
  const compactKw = normKw.replace(/\s+/g, '');
  if (compactKw.length >= 3 && compactStudent.includes(compactKw)) {
    return true;
  }

  // Token overlap with numeric awareness (ignoring pure operator punctuation like `=`)
  const kwTokens = tokenizeMeaningful(keyword, false);
  if (kwTokens.length >= 1) {
    let hitCount = 0;
    let numericMissed = false;
    for (const t of kwTokens) {
      const isNum = /^\d+(?:\.\d+)?$/.test(t);
      const hasToken = isNum
        ? isNumericTokenMatched(t, studentTokens, studentNumbers)
        : studentTokens.has(t) || (t.length >= 3 && normalizedStudent.includes(t));
      if (hasToken) {
        hitCount++;
      } else if (isNum) {
        numericMissed = true;
      }
    }
    if (!numericMissed && hitCount / kwTokens.length >= 0.65) {
      return true;
    }
  }

  // Semantic synonym / electrical / C spoken aliases
  const aliasGroups: string[][] = [
    ['truyen tham tri', 'tham tri', 'pass by value', 'ban sao'],
    ['truyen tham chieu', 'tham chieu', 'con tro', 'dia chi', 'pass by reference'],
    ['tong tro', 'z', 'tro khang'],
    ['lien hop', 'i*', 'so phuc lien hop'],
    ['tri hieu dung', 'hieu dung', 'can 2'],
    ['cong suat tac dung', 'p = u * i * cosphi', 'watt', 'w'],
    ['cong suat phan khang', 'q = u * i * sinphi', 'var'],
    ['cong suat bieu kien', 's = u * i', 'va'],
    ['he so cong suat', 'cosphi'],
    ['cosphi = 1', 'he so cong suat = 1', 'dong pha'],
    ['q = 0', 'cong suat phan khang = 0', 'khong co cong suat phan khang', 'triet tieu q'],
    ['bu tu', 'mac song song', 'tu bu'],
    ['cong huong dien ap', 'cong huong ap', 'xl = xc', 'x = 0'],
    ['cap phat dong', 'malloc', 'calloc', 'free'],
    ['de quy', 'goi lai chinh no', 'dieu kien dung'],
    ['so nguyen to', 'uoc', 'chia het', 'can bac hai'],
    ['nullchar', 'ky tu null', 'ket thuc chuoi', 'ascii = 0'],
    ['struct', 'kieu cau truc', 'vung nho rieng', 'tong cac thanh phan'],
    ['union', 'dung chung vung nho', 'thanh phan lon nhat'],
    ['do while', 'chay it nhat 1 lan', 'toi thieu 1 lan', 'kiem tra dieu kien sau'],
  ];

  for (const group of aliasGroups) {
    const kwInGroup = group.some((alias) => normKw.includes(alias));
    if (kwInGroup) {
      const studentHitAlias = group.some((alias) => normalizedStudent.includes(alias));
      if (studentHitAlias && kwTokens.length <= 4) {
        return true;
      }
    }
  }

  return false;
}

function evaluateOutlineCoverage(
  outline: string[],
  normalizedStudent: string,
  studentTokens: Set<string>,
  studentNumbers: number[]
): { covered: string[]; missing: string[] } {
  const covered: string[] = [];
  const missing: string[] = [];

  for (const step of outline) {
    const stepTokens = tokenizeMeaningful(step, false);
    if (stepTokens.length === 0) {
      covered.push(step);
      continue;
    }

    let matched = 0;
    for (const tok of stepTokens) {
      const isNum = /^\d+(?:\.\d+)?$/.test(tok);
      const hit = isNum
        ? isNumericTokenMatched(tok, studentTokens, studentNumbers)
        : studentTokens.has(tok) || (tok.length >= 4 && normalizedStudent.includes(tok));
      if (hit) {
        matched++;
      }
    }

    const ratio = matched / stepTokens.length;
    if (ratio >= 0.35 || (stepTokens.length >= 6 && matched >= 3)) {
      covered.push(step);
    } else {
      missing.push(step);
    }
  }

  return { covered, missing };
}

function buildDynamicFollowUp(
  input: FreeEvaluationInput,
  missingKeywords: string[],
  missingSteps: string[]
): string {
  const courseLower = (input.courseName || '').toLowerCase();

  if (missingKeywords.length > 0) {
    const targetKw = missingKeywords[0];
    if (courseLower.includes('điện')) {
      return `Trong bài giải vừa rồi bạn chưa nhắc rõ "${targetKw}". Bạn hãy giải thích ngắn gọn vai trò hoặc công thức liên quan tới "${targetKw}" và điều gì xảy ra nếu đổi đơn vị hoặc nhầm dấu ở bước này?`;
    }
    if (courseLower.includes('lập trình') || courseLower.includes('c')) {
      return `Bạn chưa đề cập tới "${targetKw}". Nếu bỏ qua hoặc xử lý sai "${targetKw}" trong chương trình C thì kết quả chạy thực tế sẽ bị lỗi gì?`;
    }
    return `Bạn chưa nhắc tới từ khóa "${targetKw}". Bạn có thể giải thích rõ hơn ý nghĩa của "${targetKw}" trong câu hỏi này không?`;
  }

  if (missingSteps.length > 0) {
    return `Phần trình bày của bạn khá sát, nhưng hãy nói rõ thêm bước: "${missingSteps[0]}". Tại sao bước này lại quyết định tính chính xác của toàn bài?`;
  }

  if (input.commonTrap) {
    return `Bạn đã nắm tốt ý chính. Câu hỏi chốt điểm cao từ giảng viên: Theo lưu ý "${input.commonTrap}", nếu gặp tình huống dễ nhầm đó trong đề thi thì bạn kiểm tra và xử lý thế nào?`;
  }

  return 'Nếu giảng viên thay đổi điều kiện đầu vào của bài toán này, hướng giải của bạn cần điều chỉnh ở bước nào?';
}

function buildImprovedSample(outline: string[]): string {
  if (outline.length === 0) {
    return 'Thưa thầy/cô, em xin trình bày ngắn gọn định nghĩa cốt lõi, các bước giải quyết trọng tâm và lưu ý kiểm tra điều kiện biên để đảm bảo kết quả chính xác.';
  }
  const cleanSteps = outline.map((step) => step.trim().replace(/\.$/, ''));
  if (cleanSteps.length === 1) {
    return `Thưa thầy/cô, nội dung trọng tâm của câu này là: ${cleanSteps[0]}.`;
  }
  const [first, ...rest] = cleanSteps;
  const last = rest.pop();
  const middle = rest.length > 0 ? ` Tiếp theo, ${rest.join('; sau đó ')}.` : '';
  return `Thưa thầy/cô, trước hết ${first.charAt(0).toLowerCase()}${first.slice(1)}.${middle} Cuối cùng, ${last ? `${last.charAt(0).toLowerCase()}${last.slice(1)}` : ''}.`;
}

export function resolveOralScale(
  courseName?: string,
  questionText?: string
): { maxScore: number; scaleLabel: string } {
  const lowerCourse = (courseName || '').toLowerCase();
  const lowerQuestion = (questionText || '').toLowerCase();
  if (lowerQuestion.includes('lý thuyết') || lowerQuestion.includes('(2đ)')) {
    return { maxScore: 2, scaleLabel: '2 điểm (câu lý thuyết)' };
  }
  if (lowerCourse.includes('điện')) {
    return { maxScore: 8, scaleLabel: '8 điểm (câu bài tập)' };
  }
  if (lowerCourse.includes('lập trình') || lowerCourse.includes('ngôn ngữ c')) {
    if (
      lowerQuestion.includes('(8đ)') ||
      lowerQuestion.includes('câu 2') ||
      lowerQuestion.includes('lệnh 1') ||
      lowerQuestion.includes('lệnh 2') ||
      lowerQuestion.includes('lệnh 3') ||
      lowerQuestion.includes('bài tập')
    ) {
      return { maxScore: 8, scaleLabel: '8 điểm (câu bài tập)' };
    }
    return { maxScore: 2, scaleLabel: '2 điểm (câu lý thuyết)' };
  }
  return { maxScore: 10, scaleLabel: '10 điểm' };
}

export function evaluateOralAnswerFree(input: FreeEvaluationInput): OralEvaluationResult {
  const answer = input.studentAnswerText.trim();
  const normalizedStudent = normalizeForMatch(answer);
  const studentTokenList = tokenizeMeaningful(answer, false);
  const studentTokens = new Set(studentTokenList);
  const studentNumbers = extractNumbers(normalizedStudent);
  const { maxScore } = resolveOralScale(input.courseName, input.question);

  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  for (const kw of input.mandatoryKeywords) {
    if (isKeywordMatched(kw, normalizedStudent, studentTokens, studentNumbers)) {
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  }

  const { covered: coveredSteps, missing: missingSteps } = evaluateOutlineCoverage(
    input.modelAnswerOutline,
    normalizedStudent,
    studentTokens,
    studentNumbers
  );

  const kwRatio =
    input.mandatoryKeywords.length > 0
      ? matchedKeywords.length / input.mandatoryKeywords.length
      : 0.7;

  const outlineRatio =
    input.modelAnswerOutline.length > 0
      ? coveredSteps.length / input.modelAnswerOutline.length
      : 0.7;

  // Penalize very brief answers (< 5 meaningful tokens)
  const lengthMultiplier =
    studentTokenList.length >= 5
      ? 1
      : studentTokenList.length >= 3
        ? 0.88
        : 0.65;

  let rawScore = (kwRatio * 0.62 + outlineRatio * 0.38) * maxScore * lengthMultiplier;
  if (matchedKeywords.length === 0 && coveredSteps.length === 0) {
    rawScore = Math.min(rawScore, maxScore * 0.2);
  } else if (matchedKeywords.length === input.mandatoryKeywords.length && outlineRatio >= 0.66) {
    rawScore = Math.max(rawScore, maxScore * 0.85);
  }

  const step = maxScore <= 2 ? 4 : 2; // 0.25 step on 2-point scale; 0.5 step on 8/10-point scale
  const minFloor = maxScore <= 2 ? 0.25 : 0.5;
  const score = Math.round(Math.max(minFloor, Math.min(maxScore, rawScore)) * step) / step;
  const scoreOutOfTen = Math.round(((score / maxScore) * 10) * 2) / 2;
  const scoreRatio = score / maxScore;

  let verdict: OralEvaluationResult['verdict'];
  if (scoreRatio >= 0.7 && (kwRatio >= 0.5 || outlineRatio >= 0.6)) {
    verdict = 'Đạt tốt';
  } else if (scoreRatio >= 0.35 || matchedKeywords.length > 0 || coveredSteps.length > 0) {
    verdict = 'Cần bổ sung ý';
  } else {
    verdict = 'Lạc trọng tâm';
  }

  const feedbackParts: string[] = [];
  if (verdict === 'Đạt tốt') {
    feedbackParts.push(
      `Trả lời chắc ý (${score}/${maxScore} điểm): bạn đã nêu trúng ${matchedKeywords.length}/${input.mandatoryKeywords.length} từ khóa cốt lõi và bao quát ${coveredSteps.length}/${input.modelAnswerOutline.length} bước trong dàn ý chuẩn.`
    );
    if (missingKeywords.length > 0) {
      feedbackParts.push(
        `Để đạt điểm tối đa (${maxScore}/${maxScore}) trước hội đồng, bạn nên lồng thêm: ${missingKeywords.slice(0, 3).join(', ')}.`
      );
    } else {
      feedbackParts.push('Cấu trúc trình bày đầy đủ, đúng trọng tâm và giữ được nhịp trả lời vấn đáp.');
    }
  } else if (verdict === 'Cần bổ sung ý') {
    feedbackParts.push(
      `Hướng đi đúng nhưng còn thiếu ý (${score}/${maxScore} điểm): bạn mới chạm được ${matchedKeywords.length}/${input.mandatoryKeywords.length} từ khóa bắt buộc.`
    );
    if (missingSteps.length > 0) {
      feedbackParts.push(`Cần bổ sung rõ phần: "${missingSteps[0]}".`);
    }
    if (input.commonTrap) {
      feedbackParts.push(`Lưu ý tránh bẫy: ${input.commonTrap}`);
    }
  } else {
    feedbackParts.push(
      `Câu trả lời chưa bám sát trọng tâm câu hỏi (${score}/${maxScore} điểm). Hãy bắt đầu bằng định nghĩa/công thức gốc và nêu các từ khóa bắt buộc: ${input.mandatoryKeywords.slice(0, 4).join(', ')}.`
    );
    if (input.commonTrap) {
      feedbackParts.push(`Cảnh báo lỗi thường gặp: ${input.commonTrap}`);
    }
  }

  return {
    transcribedAnswer: answer,
    verdict,
    score,
    maxScore,
    scoreOutOfTen,
    matchedKeywords,
    missingKeywords,
    examinerFeedback: feedbackParts.join(' '),
    suggestedFollowUp: buildDynamicFollowUp(input, missingKeywords, missingSteps),
    improvedSample: buildImprovedSample(input.modelAnswerOutline),
  };
}
