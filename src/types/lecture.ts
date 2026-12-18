export type OralDifficulty = 'Cơ bản' | 'Vận dụng' | 'Phản biện';

export interface SlideNote {
  slideNumber: string;
  title: string;
  keyPoints: string[];
  formulasOrTerms: string[];
  lecturerAddition: string;
  codeExample?: string;
}

export interface LectureSection {
  sectionTitle: string;
  content: string;
  emphasisNote?: string;
}

export interface EmphasizedPoint {
  topic: string;
  whatLecturerSaid: string;
  whyItMatters: string;
}

export interface PredictedQuestion {
  id: string;
  difficulty: OralDifficulty;
  question: string;
  modelAnswerOutline: string[];
  mandatoryKeywords: string[];
  commonTrap: string;
  codeExample?: string;
  mastered?: boolean;
}

export interface TrapWarning {
  mistake: string;
  howToAvoid: string;
}

export interface OralExamTips {
  emphasizedPoints: EmphasizedPoint[];
  predictedQuestions: PredictedQuestion[];
  trapWarnings: TrapWarning[];
  deliveryTips: string[];
}

export interface LectureSession {
  id: string;
  courseName: string;
  sessionTitle: string;
  lecturerName?: string;
  createdAt: string;
  updatedAt: string;
  slideCount: number;
  durationLabel?: string;
  videoUrl?: string;
  videoParts?: Array<{ label: string; url: string }>;
  rawTranscript: string;
  summary: string;
  slideNotes: SlideNote[];
  cleanedLectureNotes: LectureSection[];
  oralExamTips: OralExamTips;
}

export interface UploadedSlideInput {
  id: string;
  name: string;
  mimeType: string;
  base64: string;
  previewUrl?: string;
  sizeBytes?: number;
}

export interface OralEvaluationResult {
  transcribedAnswer: string;
  verdict: 'Đạt tốt' | 'Cần bổ sung ý' | 'Lạc trọng tâm';
  score?: number;
  maxScore?: number;
  scoreOutOfTen?: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  examinerFeedback: string;
  suggestedFollowUp: string;
  improvedSample: string;
}

export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
}
