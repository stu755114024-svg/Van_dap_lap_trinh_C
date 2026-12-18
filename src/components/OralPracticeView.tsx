import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  Eye,
  EyeOff,
  Keyboard,
  Loader2,
  Mic,
  Send,
  Square,
  XCircle,
} from 'lucide-react';
import type { LectureSession, OralEvaluationResult } from '../types/lecture';
import { evaluateOralAnswerFree, resolveOralScale } from '../utils/freeOralEvaluator';
import { CodeSnippetBlock } from './CodeSnippetBlock';
import { NoelGiftIcon } from './NoelDecorations';

interface SpeechRecognitionResultAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionResultAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => BrowserSpeechRecognition;

interface SymbolItem {
  symbol: string;
  label: string;
}

interface SymbolCategory {
  id: 'common' | 'electrical' | 'math_c';
  title: string;
  items: SymbolItem[];
}

const SYMBOL_CATEGORIES: SymbolCategory[] = [
  {
    id: 'common',
    title: 'Hay dùng',
    items: [
      { symbol: '√2', label: 'Căn bậc hai của 2' },
      { symbol: '√3', label: 'Căn bậc hai của 3' },
      { symbol: '√', label: 'Dấu căn bậc hai' },
      { symbol: 'φ', label: 'Phi (góc lệch pha)' },
      { symbol: 'ψ', label: 'Psi / Si (pha ban đầu)' },
      { symbol: 'ω', label: 'Omega nhỏ (tần số góc)' },
      { symbol: 'Ω', label: 'Ôm (đơn vị điện trở)' },
      { symbol: 'π', label: 'Số Pi' },
      { symbol: '∠', label: 'Góc pha số phức' },
      { symbol: '°', label: 'Kí hiệu độ' },
      { symbol: 'Δ', label: 'Delta (độ biến thiên / tổn thất)' },
      { symbol: 'μ', label: 'Micro (10⁻⁶)' },
      { symbol: 'η', label: 'Eta (hiệu suất)' },
      { symbol: '²', label: 'Bình phương (mũ 2)' },
      { symbol: '≈', label: 'Xấp xỉ bằng' },
      { symbol: '≠', label: 'Khác' },
      { symbol: '≤', label: 'Nhỏ hơn hoặc bằng' },
      { symbol: '≥', label: 'Lớn hơn hoặc bằng' },
      { symbol: '→', label: 'Mũi tên suy ra' },
    ],
  },
  {
    id: 'electrical',
    title: 'Kỹ thuật điện',
    items: [
      { symbol: '√2', label: 'Căn bậc hai của 2' },
      { symbol: '√3', label: 'Căn bậc hai của 3' },
      { symbol: '√', label: 'Dấu căn bậc hai' },
      { symbol: 'φ', label: 'Phi (góc lệch pha)' },
      { symbol: 'ψ', label: 'Psi / Si (pha ban đầu)' },
      { symbol: 'ω', label: 'Omega nhỏ (tần số góc)' },
      { symbol: 'Ω', label: 'Ôm (đơn vị điện trở)' },
      { symbol: '∠', label: 'Góc pha số phức' },
      { symbol: '°', label: 'Kí hiệu độ' },
      { symbol: 'π', label: 'Số Pi' },
      { symbol: 'U̇', label: 'Điện áp phức hiệu dụng' },
      { symbol: 'İ', label: 'Dòng điện phức hiệu dụng' },
      { symbol: 'Ė', label: 'Sức điện động phức' },
      { symbol: 'Ż', label: 'Tổng trở phức' },
      { symbol: 'Ẏ', label: 'Tổng dẫn phức' },
      { symbol: 'S̃', label: 'Công suất biểu kiến phức' },
      { symbol: 'İ*', label: 'Dòng điện phức liên hợp' },
      { symbol: 'Φ', label: 'Phi hoa / Từ thông' },
      { symbol: 'cosφ', label: 'Hệ số công suất cosφ' },
      { symbol: 'tgφ', label: 'Tang góc pha tgφ' },
      { symbol: 'ΔP', label: 'Tổn thất công suất tác dụng' },
      { symbol: 'ΔQ', label: 'Công suất phản kháng cần bù' },
      { symbol: 'μF', label: 'Microfara (điện dung)' },
      { symbol: 'mH', label: 'Milihenry (điện cảm)' },
      { symbol: 'kΩ', label: 'Kilô-ôm' },
    ],
  },
  {
    id: 'math_c',
    title: 'Toán & C',
    items: [
      { symbol: '±', label: 'Cộng trừ' },
      { symbol: '×', label: 'Dấu nhân' },
      { symbol: '·', label: 'Nhân chấm' },
      { symbol: '÷', label: 'Dấu chia' },
      { symbol: '³', label: 'Lập phương (mũ 3)' },
      { symbol: '⁻¹', label: 'Mũ trừ 1 (nghịch đảo)' },
      { symbol: '∞', label: 'Vô cùng' },
      { symbol: '⇒', label: 'Suy ra' },
      { symbol: '⇔', label: 'Tương đương' },
      { symbol: '∑', label: 'Tổng Sigma' },
      { symbol: '∫', label: 'Tích phân' },
      { symbol: '∈', label: 'Thuộc' },
      { symbol: '\\0', label: 'Kí tự kết thúc chuỗi trong C' },
      { symbol: '&&', label: 'Toán tử AND logic trong C' },
      { symbol: '||', label: 'Toán tử OR logic trong C' },
      { symbol: '!=', label: 'Khác nhau trong C' },
      { symbol: '==', label: 'So sánh bằng trong C' },
      { symbol: '->', label: 'Truy cập trường qua con trỏ struct' },
    ],
  },
];

interface OralPracticeViewProps {
  session: LectureSession;
  initialQuestionId?: string;
  onToggleMastered: (sessionId: string, questionId: string) => void;
  onBackToSession: () => void;
}

export const OralPracticeView: React.FC<OralPracticeViewProps> = ({
  session,
  initialQuestionId,
  onToggleMastered,
  onBackToSession,
}) => {
  const questions = session.oralExamTips.predictedQuestions;
  const initialIndex = initialQuestionId
    ? Math.max(
        0,
        questions.findIndex((q) => q.id === initialQuestionId)
      )
    : 0;

  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [showOutline, setShowOutline] = useState(false);
  const [showKeywordsHint, setShowKeywordsHint] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [answerText, setAnswerText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<OralEvaluationResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showSymbolPalette, setShowSymbolPalette] = useState(true);
  const [activeSymbolTab, setActiveSymbolTab] = useState<'common' | 'electrical' | 'math_c'>(
    session.courseName.toLowerCase().includes('điện') ? 'electrical' : 'common'
  );

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const baseAnswerBeforeSpeechRef = useRef<string>('');
  const latestSpokenTextRef = useRef<string>('');
  const shouldEvaluateOnStopRef = useRef<boolean>(false);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        shouldEvaluateOnStopRef.current = false;
        recognitionRef.current.abort();
        recognitionRef.current = null;
      }
    };
  }, []);

  if (questions.length === 0) {
    return (
      <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-xl p-8 text-center">
        <p className="text-sm text-stone-600">
          Buổi học này chưa có câu hỏi vấn đáp dự kiến để luyện tập.
        </p>
        <button
          type="button"
          onClick={onBackToSession}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#9F1239] px-4 py-2 text-xs font-medium text-white hover:bg-[#881337]"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại bài giảng
        </button>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const oralScale = resolveOralScale(session.courseName, currentQuestion?.question);

  const switchQuestion = (nextIdx: number) => {
    if (recognitionRef.current) {
      shouldEvaluateOnStopRef.current = false;
      recognitionRef.current.abort();
      recognitionRef.current = null;
    }
    setIsRecording(false);
    setCurrentIndex(nextIdx);
    setShowOutline(false);
    setShowKeywordsHint(false);
    setShowCode(false);
    setAnswerText('');
    setEvaluation(null);
    setErrorMsg(null);
  };

  const insertSymbolAtCursor = (symbol: string) => {
    const el = textareaRef.current;
    if (!el) {
      setAnswerText((prev) => prev + symbol);
      return;
    }

    const start = el.selectionStart ?? answerText.length;
    const end = el.selectionEnd ?? answerText.length;
    const nextValue = answerText.slice(0, start) + symbol + answerText.slice(end);
    const nextCaret = start + symbol.length;

    setAnswerText(nextValue);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(nextCaret, nextCaret);
    });
  };

  const evaluateAnswer = async (overrideText?: string) => {
    const textToGrade = (overrideText ?? answerText).trim();
    if (!textToGrade) {
      setErrorMsg('Chưa nhận được câu trả lời. Bạn hãy gõ câu trả lời hoặc nói qua Micro.');
      return;
    }

    setIsEvaluating(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/evaluate-oral-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: currentQuestion.question,
          difficulty: currentQuestion.difficulty,
          courseName: session.courseName,
          modelAnswerOutline: currentQuestion.modelAnswerOutline,
          mandatoryKeywords: currentQuestion.mandatoryKeywords,
          commonTrap: currentQuestion.commonTrap,
          studentAnswerText: textToGrade,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Không thể chấm câu trả lời.');
      }

      setEvaluation(data);
    } catch {
      const localResult = evaluateOralAnswerFree({
        question: currentQuestion.question,
        difficulty: currentQuestion.difficulty,
        courseName: session.courseName,
        modelAnswerOutline: currentQuestion.modelAnswerOutline,
        mandatoryKeywords: currentQuestion.mandatoryKeywords,
        commonTrap: currentQuestion.commonTrap,
        studentAnswerText: textToGrade,
      });
      setEvaluation(localResult);
    } finally {
      setIsEvaluating(false);
    }
  };

  const startVoiceAnswer = () => {
    setErrorMsg(null);
    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const RecognitionCtor = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!RecognitionCtor) {
      setErrorMsg(
        'Trình duyệt hiện tại chưa hỗ trợ nhận diện giọng nói trực tiếp. Hãy dùng Chrome/Edge để nói qua Micro hoặc gõ câu trả lời vào ô bên dưới.'
      );
      return;
    }

    try {
      const rec = new RecognitionCtor();
      rec.lang = 'vi-VN';
      rec.continuous = true;
      rec.interimResults = true;

      const prefix = answerText.trim();
      baseAnswerBeforeSpeechRef.current = prefix;
      latestSpokenTextRef.current = prefix;
      shouldEvaluateOnStopRef.current = false;

      rec.onresult = (event) => {
        let finalPart = '';
        let interimPart = '';
        for (let i = 0; i < event.results.length; i++) {
          const result = event.results[i];
          const text = result[0]?.transcript || '';
          if (result.isFinal) {
            finalPart += text + ' ';
          } else {
            interimPart += text;
          }
        }
        const combinedSpoken = `${finalPart}${interimPart}`.trim();
        const combinedAll = baseAnswerBeforeSpeechRef.current
          ? combinedSpoken
            ? `${baseAnswerBeforeSpeechRef.current} ${combinedSpoken}`
            : baseAnswerBeforeSpeechRef.current
          : combinedSpoken;
        latestSpokenTextRef.current = combinedAll;
        setAnswerText(combinedAll);
      };

      rec.onerror = (ev) => {
        if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
          setErrorMsg('Chưa được cấp quyền Micro. Bạn hãy cho phép quyền micro hoặc gõ câu trả lời trực tiếp.');
        } else if (ev.error !== 'aborted' && ev.error !== 'no-speech') {
          setErrorMsg('Không thể thu tiếng ổn định lúc này. Bạn có thể nói lại hoặc gõ trực tiếp vào ô bên dưới.');
        }
      };

      rec.onend = () => {
        recognitionRef.current = null;
        setIsRecording(false);
        if (shouldEvaluateOnStopRef.current) {
          shouldEvaluateOnStopRef.current = false;
          const finalText = latestSpokenTextRef.current.trim();
          if (finalText) {
            void evaluateAnswer(finalText);
          } else {
            setErrorMsg('Chưa nghe rõ lời nói qua Micro. Bạn hãy nói lại gần micro hơn hoặc gõ vào ô trả lời.');
          }
        }
      };

      rec.start();
      recognitionRef.current = rec;
      setIsRecording(true);
    } catch {
      setErrorMsg('Không thể mở micro. Bạn có thể gõ câu trả lời trực tiếp vào ô bên dưới.');
    }
  };

  const stopVoiceAnswer = () => {
    const rec = recognitionRef.current;
    if (rec) {
      shouldEvaluateOnStopRef.current = true;
      try {
        rec.stop();
      } catch {
        shouldEvaluateOnStopRef.current = false;
        recognitionRef.current = null;
        setIsRecording(false);
        const finalText = latestSpokenTextRef.current.trim();
        if (finalText) {
          void evaluateAnswer(finalText);
        }
      }
    } else {
      setIsRecording(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6DDD0] pb-4">
        <div>
          <button
            type="button"
            onClick={onBackToSession}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 hover:text-[#1C241E] mb-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Quay lại {session.sessionTitle}
          </button>
          <h1 className="text-2xl font-semibold tracking-tight text-[#1C241E]">
            Phòng Luyện Thi Vấn Đáp
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => switchQuestion(currentIndex - 1)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6DDD0] bg-white px-3 py-2 text-xs font-medium text-stone-700 hover:bg-[#FAF6EE] disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Câu trước
          </button>
          <select
            aria-label="Chọn nhanh câu hỏi luyện tập"
            value={currentIndex}
            onChange={(e) => switchQuestion(Number(e.target.value))}
            className="rounded-lg border border-[#E6DDD0] bg-white px-2.5 py-2 font-mono text-xs tabular-nums text-stone-700 focus:border-[#9F1239] focus:outline-none max-w-[200px] truncate"
          >
            {questions.map((q, idx) => (
              <option key={q.id} value={idx}>
                {idx + 1}/{questions.length} · {q.question.slice(0, 42)}
                {q.question.length > 42 ? '…' : ''}
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={currentIndex === questions.length - 1}
            onClick={() => switchQuestion(currentIndex + 1)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6DDD0] bg-white px-3 py-2 text-xs font-medium text-stone-700 hover:bg-[#FAF6EE] disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            Câu tiếp
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Question Prompt & Hints */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-stone-500">
              <span>
                Câu hỏi {currentIndex + 1} · Mức độ: {currentQuestion.difficulty} · Thang điểm: {oralScale.scaleLabel}
              </span>
              <button
                type="button"
                onClick={() => onToggleMastered(session.id, currentQuestion.id)}
                className={`inline-flex items-center gap-1.5 font-medium ${
                  currentQuestion.mastered ? 'text-[#166534]' : 'text-stone-600 hover:text-[#1C241E]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {currentQuestion.mastered ? 'Đã thuộc' : 'Đánh dấu đã thuộc'}
              </button>
            </div>

            <h2 className="mt-3 text-xl font-semibold text-[#1C241E] leading-snug">
              {currentQuestion.question}
            </h2>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowKeywordsHint((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6DDD0] bg-[#FAF6EE] px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-[#F3EDE2] whitespace-nowrap shrink-0"
              >
                {showKeywordsHint ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showKeywordsHint ? 'Ẩn gợi ý từ khóa' : 'Gợi ý từ khóa'}
              </button>
              <button
                type="button"
                onClick={() => setShowOutline((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6DDD0] bg-[#FAF6EE] px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-[#F3EDE2] whitespace-nowrap shrink-0"
              >
                {showOutline ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showOutline ? 'Ẩn đáp án mẫu' : 'Xem dàn ý chuẩn'}
              </button>
              {currentQuestion.codeExample && (
                <button
                  type="button"
                  onClick={() => setShowCode((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6DDD0] bg-[#FAF6EE] px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-[#F3EDE2] whitespace-nowrap shrink-0"
                >
                  <Code2 className="w-3.5 h-3.5 text-[#166534]" />
                  {showCode ? 'Ẩn code C mẫu' : 'Xem code C mẫu'}
                </button>
              )}
            </div>

            {showKeywordsHint && (
              <div className="mt-4 pt-4 border-t border-[#EFE8DC]">
                <p className="text-xs font-semibold text-stone-600 mb-1">Từ khóa nên nhắc tới:</p>
                <p className="text-sm font-medium text-[#166534]">
                  {currentQuestion.mandatoryKeywords.join(' · ')}
                </p>
              </div>
            )}

            {showOutline && (
              <div className="mt-4 pt-4 border-t border-[#EFE8DC] space-y-3">
                <div>
                  <p className="text-xs font-semibold text-stone-700 mb-1.5">Dàn ý chuẩn 30–60s:</p>
                  <ul className="space-y-1.5 text-sm text-stone-700 list-disc pl-5">
                    {currentQuestion.modelAnswerOutline.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-3 text-xs text-amber-950">
                  <span className="font-semibold text-amber-900">Lưu ý bẫy: </span>
                  {currentQuestion.commonTrap}
                </div>
              </div>
            )}

            {showCode && currentQuestion.codeExample && (
              <div className="mt-4 pt-4 border-t border-[#EFE8DC]">
                <CodeSnippetBlock code={currentQuestion.codeExample} />
              </div>
            )}
          </div>
        </div>

        {/* Right: Student Response & Examiner Feedback */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <h3 className="text-sm font-semibold text-[#1C241E]">
                Trả lời thử như khi ngồi trước hội đồng
              </h3>
              {!isRecording ? (
                <button
                  type="button"
                  disabled={isEvaluating}
                  onClick={startVoiceAnswer}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-[#166534] hover:bg-emerald-100 disabled:opacity-50 whitespace-nowrap shrink-0"
                >
                  <Mic className="w-3.5 h-3.5" />
                  Nói trả lời qua Micro
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopVoiceAnswer}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#9F1239] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#881337] whitespace-nowrap shrink-0"
                >
                  <Square className="w-3.5 h-3.5" />
                  Dừng & Chấm điểm
                </button>
              )}
            </div>

            <textarea
              ref={textareaRef}
              rows={5}
              value={answerText}
              onChange={(e) => setAnswerText(e.target.value)}
              placeholder="Nhấn 'Nói trả lời qua Micro' để tập nói thành tiếng, hoặc tự gõ nhanh dàn ý câu trả lời của bạn vào đây..."
              className="w-full rounded-lg border border-[#E6DDD0] bg-[#FAF6EE]/60 px-3.5 py-2.5 text-sm leading-relaxed text-[#1C241E] placeholder:text-stone-400 focus:border-[#9F1239] focus:bg-white focus:outline-none"
            />

            {/* Symbol Picker Palette */}
            <div className="mt-3 rounded-lg border border-[#E6DDD0] bg-[#FAF6EE]/70">
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-[#EFE8DC]">
                <button
                  type="button"
                  onClick={() => setShowSymbolPalette((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 hover:text-[#1C241E]"
                >
                  <Keyboard className="w-3.5 h-3.5 text-[#166534]" />
                  <span>Bảng kí hiệu nhanh (√2, φ, ψ, Ω, ∠…)</span>
                  <span className="text-[11px] text-stone-400">
                    {showSymbolPalette ? '· Thu gọn' : '· Mở rộng'}
                  </span>
                </button>

                {showSymbolPalette && (
                  <div className="flex items-center gap-1">
                    {SYMBOL_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => setActiveSymbolTab(cat.id)}
                        className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                          activeSymbolTab === cat.id
                            ? 'bg-[#9F1239] text-white'
                            : 'text-stone-600 hover:bg-[#EFE8DC]'
                        }`}
                      >
                        {cat.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {showSymbolPalette && (
                <div className="p-2.5">
                  <div className="flex flex-wrap gap-1.5">
                    {SYMBOL_CATEGORIES.find((c) => c.id === activeSymbolTab)?.items.map((item) => (
                      <button
                        key={`${activeSymbolTab}-${item.symbol}`}
                        type="button"
                        title={item.label}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => insertSymbolAtCursor(item.symbol)}
                        className="min-w-[34px] rounded-md border border-[#E6DDD0] bg-white px-2 py-1 font-mono text-xs font-medium text-[#1C241E] hover:border-rose-300 hover:bg-rose-50 hover:text-[#9F1239] active:bg-rose-100 transition-colors"
                      >
                        {item.symbol}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-[11px] text-stone-500">
                    Nhấn vào kí hiệu để chèn đúng vị trí con trỏ trong ô trả lời. Rê chuột lên nút để xem tên kí hiệu.
                  </p>
                </div>
              )}
            </div>

            {errorMsg && (
              <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs text-red-800">
                {errorMsg}
              </div>
            )}

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                disabled={isEvaluating || isRecording || !answerText.trim()}
                onClick={() => evaluateAnswer()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#9F1239] px-4 py-2 text-xs font-semibold text-white hover:bg-[#881337] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
              >
                {isEvaluating ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Đang chấm câu trả lời...
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    Nhận xét câu trả lời
                  </>
                )}
              </button>
            </div>
          </div>

          {evaluation && (
            <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#EFE8DC]">
                <h3 className="text-sm font-semibold text-[#1C241E]">Nhận xét từ Giám khảo</h3>
                <div className="flex items-center gap-3">
                  {(evaluation.score !== undefined || evaluation.scoreOutOfTen !== undefined) && (
                    <span className="font-mono text-xs font-semibold tabular-nums text-stone-700">
                      {evaluation.score !== undefined && evaluation.maxScore !== undefined
                        ? `${evaluation.score}/${evaluation.maxScore} điểm`
                        : `${evaluation.scoreOutOfTen}/10`}
                    </span>
                  )}
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      evaluation.verdict === 'Đạt tốt'
                        ? 'text-emerald-700'
                        : evaluation.verdict === 'Cần bổ sung ý'
                          ? 'text-amber-700'
                          : 'text-red-700'
                    }`}
                  >
                    {evaluation.verdict === 'Đạt tốt' ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{evaluation.verdict}</span>
                        <NoelGiftIcon className="w-4 h-4 shrink-0" />
                      </>
                    ) : evaluation.verdict === 'Cần bổ sung ý' ? (
                      <>
                        <AlertTriangle className="w-4 h-4" />
                        <span>{evaluation.verdict}</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        <span>{evaluation.verdict}</span>
                      </>
                    )}
                  </span>
                </div>
              </div>

              <p className="text-sm text-stone-700 leading-relaxed">{evaluation.examinerFeedback}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg border border-[#E6DDD0] bg-[#FAF6EE]/70 p-3">
                  <p className="font-semibold text-[#166534] mb-1">Từ khóa đã nêu trúng</p>
                  <p className="text-stone-700">
                    {evaluation.matchedKeywords.length > 0
                      ? evaluation.matchedKeywords.join(', ')
                      : 'Chưa có từ khóa trùng khớp'}
                  </p>
                </div>
                <div className="rounded-lg border border-[#E6DDD0] bg-[#FAF6EE]/70 p-3">
                  <p className="font-semibold text-[#B45309] mb-1">Từ khóa còn thiếu</p>
                  <p className="text-stone-700">
                    {evaluation.missingKeywords.length > 0
                      ? evaluation.missingKeywords.join(', ')
                      : 'Đã nêu đủ các từ khóa cốt lõi'}
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-3.5">
                <p className="text-xs font-semibold text-amber-900 mb-1">
                  Câu hỏi phụ thầy cô có thể hỏi tiếp:
                </p>
                <p className="text-sm font-medium text-amber-950">{evaluation.suggestedFollowUp}</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-stone-700 mb-1">
                  Cách diễn đạt mẫu trong 30 giây:
                </p>
                <p className="text-sm text-stone-700 leading-relaxed italic">
                  “{evaluation.improvedSample}”
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
