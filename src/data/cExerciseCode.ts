import type { LectureSession } from '../types/lecture';
import { C_EXERCISE_CODE_PART1 } from './cExerciseCodePart1';
import { C_EXERCISE_CODE_PART2 } from './cExerciseCodePart2';
import { C_EXERCISE_CODE_PART3 } from './cExerciseCodePart3';

export const C_EXERCISE_CODE: Record<string, string> = {
  ...C_EXERCISE_CODE_PART1,
  ...C_EXERCISE_CODE_PART2,
  ...C_EXERCISE_CODE_PART3,
};

function slideNumberToCodeKey(slideNumber: string): string | null {
  const match = slideNumber.match(/^Đề\s+(\d+)\s*·\s*Lệnh\s+(\d+)$/i);
  if (!match) return null;
  return `c-kdl-de${match[1]}-l${match[2]}`;
}

export function attachCExerciseCode(session: LectureSession): LectureSession {
  return {
    ...session,
    slideNotes: session.slideNotes.map((slide) => {
      const key = slideNumberToCodeKey(slide.slideNumber);
      const code = key ? C_EXERCISE_CODE[key] : undefined;
      return code ? { ...slide, codeExample: code } : slide;
    }),
    oralExamTips: {
      ...session.oralExamTips,
      predictedQuestions: session.oralExamTips.predictedQuestions.map((q) => {
        const code = C_EXERCISE_CODE[q.id];
        return code ? { ...q, codeExample: code } : q;
      }),
    },
  };
}
