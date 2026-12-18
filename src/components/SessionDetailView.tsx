import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  Download,
  FileText,
  GraduationCap,
  Lightbulb,
  MessageSquareQuote,
  Printer,
  ShieldAlert,
  Trash2,
  Video,
} from 'lucide-react';
import type { LectureSession } from '../types/lecture';
import { downloadMarkdownFile, sessionToMarkdown } from '../utils/exportMarkdown';
import { CodeSnippetBlock } from './CodeSnippetBlock';

interface SessionDetailViewProps {
  session: LectureSession;
  onToggleMastered: (sessionId: string, questionId: string) => void;
  onStartOralPractice: (questionId?: string) => void;
  onDeleteSession: (sessionId: string) => void;
}

type DetailTab = 'oral' | 'slides' | 'lecture';

export const SessionDetailView: React.FC<SessionDetailViewProps> = ({
  session,
  onToggleMastered,
  onStartOralPractice,
  onDeleteSession,
}) => {
  const [activeTab, setActiveTab] = useState<DetailTab>('oral');
  const [showRawTranscript, setShowRawTranscript] = useState(false);
  const [showAllCode, setShowAllCode] = useState(true);
  const [showVideo, setShowVideo] = useState(false);
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setActiveVideoIdx(0);
  }, [session.id]);

  const videoParts =
    session.videoParts && session.videoParts.length > 0
      ? session.videoParts
      : session.videoUrl
        ? [{ label: 'Video bài giảng', url: session.videoUrl }]
        : [];
  const activeVideo = videoParts[activeVideoIdx] || videoParts[0];

  const masteredCount = session.oralExamTips.predictedQuestions.filter((q) => q.mastered).length;
  const totalQuestions = session.oralExamTips.predictedQuestions.length;

  const handleCopyMarkdown = async () => {
    const md = sessionToMarkdown(session);
    await navigator.clipboard.writeText(md);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Editorial Session Header */}
      <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-xl p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <span className="font-medium text-[#166534]">{session.courseName}</span>
              {session.lecturerName && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{session.lecturerName}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {new Date(session.createdAt).toLocaleDateString('vi-VN')}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{session.slideCount} slide</span>
              {session.durationLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{session.durationLabel}</span>
                </>
              )}
            </div>

            <h1 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#1C241E] text-balance">
              {session.sessionTitle}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-stone-600">{session.summary}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 no-print shrink-0">
            {videoParts.length > 0 && (
              <button
                type="button"
                onClick={() => setShowVideo((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  showVideo
                    ? 'border-[#166534]/40 bg-[#F0FDF4] text-[#166534]'
                    : 'border-[#E6DDD0] bg-white text-stone-700 hover:bg-[#FAF6EE]'
                }`}
              >
                <Video className="w-3.5 h-3.5 text-[#166534]" />
                {showVideo ? 'Ẩn video gốc' : 'Xem video gốc'}
              </button>
            )}
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6DDD0] bg-[#FFFDF9] px-3 py-2 text-xs font-medium text-stone-700 hover:bg-[#FAF6EE] transition-colors whitespace-nowrap shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#166534]" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Đã sao chép' : 'Sao chép'}
            </button>
            <button
              type="button"
              onClick={() => downloadMarkdownFile(session)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6DDD0] bg-[#FFFDF9] px-3 py-2 text-xs font-medium text-stone-700 hover:bg-[#FAF6EE] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              Xuất .md
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6DDD0] bg-[#FFFDF9] px-3 py-2 text-xs font-medium text-stone-700 hover:bg-[#FAF6EE] transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              In / PDF
            </button>
            <button
              type="button"
              onClick={() => onDeleteSession(session.id)}
              aria-label="Xóa buổi học này"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6DDD0] bg-[#FFFDF9] px-2.5 py-2 text-xs font-medium text-stone-500 hover:text-[#9F1239] hover:border-rose-200 transition-colors whitespace-nowrap shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {showVideo && activeVideo && (
          <div className="mt-5 pt-5 border-t border-[#EFE8DC] space-y-3 no-print">
            {videoParts.length > 1 && (
              <div className="flex flex-wrap items-center gap-2">
                {videoParts.map((part, pIdx) => (
                  <button
                    key={part.url}
                    type="button"
                    onClick={() => setActiveVideoIdx(pIdx)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      activeVideoIdx === pIdx
                        ? 'border-[#166534] bg-[#F0FDF4] text-[#166534]'
                        : 'border-[#E6DDD0] bg-white text-stone-600 hover:bg-[#FAF6EE]'
                    }`}
                  >
                    {part.label}
                  </button>
                ))}
              </div>
            )}
            <video
              key={activeVideo.url}
              controls
              preload="metadata"
              src={activeVideo.url}
              className="w-full max-h-[420px] rounded-lg bg-stone-950 border border-[#E6DDD0]"
            />
          </div>
        )}

        {/* Navigation Tabs + Oral Practice Action */}
        <div className="mt-6 pt-5 border-t border-[#EFE8DC] flex flex-wrap items-center justify-between gap-4 no-print">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F3EDE2] rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('oral')}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'oral'
                  ? 'bg-white text-[#9F1239] shadow-xs'
                  : 'text-stone-600 hover:text-[#1C241E]'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
              Lưu ý thi vấn đáp ({totalQuestions})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('slides')}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'slides'
                  ? 'bg-white text-[#9F1239] shadow-xs'
                  : 'text-stone-600 hover:text-[#1C241E]'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-[#166534]" />
              Nội dung Slide ({session.slideNotes.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('lecture')}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'lecture'
                  ? 'bg-white text-[#9F1239] shadow-xs'
                  : 'text-stone-600 hover:text-[#1C241E]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-stone-700" />
              Lời giảng đã chép ({session.cleanedLectureNotes.length})
            </button>
          </div>

          {totalQuestions > 0 && (
            <div className="flex items-center gap-4">
              <span className="text-xs text-stone-500 font-mono tabular-nums">
                Đã thuộc: {masteredCount}/{totalQuestions} câu
              </span>
              <button
                type="button"
                onClick={() => onStartOralPractice()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#9F1239] px-4 py-2 text-xs font-semibold text-white hover:bg-[#881337] transition-colors whitespace-nowrap shrink-0"
              >
                <GraduationCap className="w-4 h-4" />
                Luyện trả lời vấn đáp
              </button>
            </div>
          )}
        </div>
      </div>

      {/* TAB 1: ORAL EXAM TIPS (LƯU Ý THI VẤN ĐÁP) */}
      {activeTab === 'oral' && (
        <div className="space-y-6">
          {/* 1. Emphasized Points by Lecturer */}
          {session.oralExamTips.emphasizedPoints.length > 0 && (
            <section className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-xl p-6 print-break-inside-avoid">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-4 h-4 text-[#B45309] shrink-0" />
                <h2 className="text-base font-semibold text-[#1C241E]">
                  Điểm giảng viên nhấn mạnh & hay hỏi xoáy
                </h2>
              </div>

              <div className="divide-y divide-[#EFE8DC]">
                {session.oralExamTips.emphasizedPoints.map((pt, idx) => (
                  <div key={idx} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-sm font-semibold text-[#1C241E]">
                        {String(idx + 1).padStart(2, '0')}. {pt.topic}
                      </h3>
                      <span className="text-xs font-medium text-[#B45309] shrink-0">
                        Trọng tâm vấn đáp
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-stone-700 leading-relaxed">
                      <span className="font-medium text-[#1C241E]">Ý giảng viên dặn: </span>
                      {pt.whatLecturerSaid}
                    </p>
                    <p className="mt-1 text-xs text-stone-500 leading-relaxed">
                      <span className="font-medium text-stone-600">Vì sao quan trọng: </span>
                      {pt.whyItMatters}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 2. Predicted Oral Questions */}
          {session.oralExamTips.predictedQuestions.length > 0 && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-base font-semibold text-[#1C241E]">
                  Bộ câu hỏi vấn đáp dự kiến & Dàn ý trả lời 30–60 giây
                </h2>
                {session.oralExamTips.predictedQuestions.some((q) => Boolean(q.codeExample)) && (
                  <button
                    type="button"
                    onClick={() => setShowAllCode((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6DDD0] bg-[#FFFDF9] px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-[#FAF6EE] transition-colors whitespace-nowrap shrink-0 no-print"
                  >
                    <Code2 className="w-3.5 h-3.5 text-[#166534]" />
                    {showAllCode ? 'Thu gọn code C' : 'Hiện tất cả code C'}
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {session.oralExamTips.predictedQuestions.map((q, idx) => (
                  <article
                    key={q.id}
                    className={`rounded-xl border p-6 transition-colors print-break-inside-avoid ${
                      q.mastered
                        ? 'bg-[#F0FDF4]/60 border-[#BBF7D0]'
                        : 'bg-[#FFFDF9] border-[#E6DDD0]'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1 max-w-3xl">
                        <div className="flex items-center gap-2 text-xs text-stone-500">
                          <span className="font-mono font-medium text-stone-700 tabular-nums">
                            Câu {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`font-medium ${
                              q.difficulty === 'Phản biện'
                                ? 'text-amber-800'
                                : q.difficulty === 'Vận dụng'
                                  ? 'text-[#166534]'
                                  : 'text-stone-700'
                            }`}
                          >
                            Mức độ: {q.difficulty}
                          </span>
                          {q.mastered && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Đã thuộc
                              </span>
                            </>
                          )}
                        </div>
                        <h3 className="text-base font-semibold text-[#1C241E] leading-snug">
                          {q.question}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 no-print shrink-0">
                        <button
                          type="button"
                          onClick={() => onToggleMastered(session.id, q.id)}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                            q.mastered
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                              : 'border-[#E6DDD0] bg-white text-stone-700 hover:bg-[#FAF6EE]'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {q.mastered ? 'Đã thuộc' : 'Đánh dấu đã thuộc'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onStartOralPractice(q.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-[#9F1239] hover:bg-rose-100 transition-colors whitespace-nowrap shrink-0"
                        >
                          Trả lời thử
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-5 pt-4 border-t border-[#EFE8DC]">
                      <div className="md:col-span-7">
                        <h4 className="text-xs font-semibold text-stone-700 mb-2">
                          Dàn ý trả lời mạch lạc
                        </h4>
                        <ul className="space-y-1.5 text-sm text-stone-700 leading-relaxed list-disc pl-5">
                          {q.modelAnswerOutline.map((step, sIdx) => (
                            <li key={sIdx}>{step}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="md:col-span-5 space-y-3">
                        <div>
                          <h4 className="text-xs font-semibold text-stone-700 mb-1">
                            Từ khóa bắt buộc phải nêu ra
                          </h4>
                          <p className="text-sm font-medium text-[#166534] leading-relaxed">
                            {q.mandatoryKeywords.join(' · ')}
                          </p>
                        </div>
                        <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-3">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-900 mb-1">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                            Bẫy thường gặp
                          </div>
                          <p className="text-xs text-amber-950 leading-relaxed">{q.commonTrap}</p>
                        </div>
                      </div>
                    </div>

                    {q.codeExample && showAllCode && (
                      <div className="mt-4">
                        <CodeSnippetBlock code={q.codeExample} />
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* 3. Common Traps & Delivery Tips */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {session.oralExamTips.trapWarnings.length > 0 && (
              <section className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-xl p-6 print-break-inside-avoid">
                <div className="flex items-center gap-2 mb-4">
                  <ShieldAlert className="w-4 h-4 text-[#9F1239] shrink-0" />
                  <h2 className="text-base font-semibold text-[#1C241E]">
                    Lỗi hay mất điểm & Cách tránh
                  </h2>
                </div>
                <div className="space-y-4">
                  {session.oralExamTips.trapWarnings.map((trap, idx) => (
                    <div key={idx} className="pb-3.5 border-b border-[#EFE8DC] last:border-0 last:pb-0">
                      <p className="text-sm font-medium text-[#1C241E]">{trap.mistake}</p>
                      <p className="mt-1 text-xs text-stone-600 leading-relaxed">
                        <span className="font-semibold text-[#166534]">Cách khắc phục: </span>
                        {trap.howToAvoid}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {session.oralExamTips.deliveryTips.length > 0 && (
              <section className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-xl p-6 print-break-inside-avoid">
                <div className="flex items-center gap-2 mb-4">
                  <Lightbulb className="w-4 h-4 text-[#B45309] shrink-0" />
                  <h2 className="text-base font-semibold text-[#1C241E]">
                    Mẹo trình bày khi đối đáp hội đồng
                  </h2>
                </div>
                <ul className="space-y-2.5 text-sm text-stone-700 leading-relaxed list-disc pl-5">
                  {session.oralExamTips.deliveryTips.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: SLIDE NOTES */}
      {activeTab === 'slides' && (
        <div className="space-y-4">
          {session.slideNotes.length === 0 ? (
            <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-xl p-8 text-center text-sm text-stone-500">
              Buổi học này chưa có dữ liệu chép từ slide.
            </div>
          ) : (
            session.slideNotes.map((slide, idx) => (
              <article
                key={idx}
                className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-xl p-6 print-break-inside-avoid"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#EFE8DC]">
                  <h3 className="text-base font-semibold text-[#1C241E]">
                    <span className="font-mono text-sm text-[#166534] mr-2">{slide.slideNumber}</span>
                    {slide.title}
                  </h3>
                  {slide.formulasOrTerms.length > 0 && (
                    <span className="text-xs font-mono text-stone-500">
                      {slide.formulasOrTerms.join(' · ')}
                    </span>
                  )}
                </div>

                <ul className="mt-4 space-y-2 text-sm text-stone-700 leading-relaxed list-disc pl-5">
                  {slide.keyPoints.map((pt, pIdx) => (
                    <li key={pIdx}>{pt}</li>
                  ))}
                </ul>

                {slide.codeExample && (
                  <div className="mt-4">
                    <CodeSnippetBlock code={slide.codeExample} />
                  </div>
                )}

                {slide.lecturerAddition && (
                  <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50/50 px-4 py-3">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-900 mb-1">
                      <MessageSquareQuote className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                      Giảng viên giải thích thêm ngoài slide
                    </div>
                    <p className="text-sm text-amber-950 leading-relaxed">{slide.lecturerAddition}</p>
                  </div>
                )}
              </article>
            ))
          )}
        </div>
      )}

      {/* TAB 3: CLEANED LECTURE SPEECH */}
      {activeTab === 'lecture' && (
        <div className="space-y-4">
          {session.cleanedLectureNotes.length === 0 ? (
            <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-xl p-8 text-center text-sm text-stone-500">
              Buổi học này chưa có bản ghi lời giảng.
            </div>
          ) : (
            <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-xl p-6 divide-y divide-[#EFE8DC]">
              {session.cleanedLectureNotes.map((sec, idx) => (
                <section key={idx} className="py-5 first:pt-0 last:pb-0 print-break-inside-avoid">
                  <h3 className="text-base font-semibold text-[#1C241E]">{sec.sectionTitle}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-700 max-w-prose">
                    {sec.content}
                  </p>
                  {sec.emphasisNote && (
                    <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50/60 px-4 py-2.5 text-xs text-amber-950 leading-relaxed">
                      <span className="font-semibold text-amber-900">Câu nhấn mạnh: </span>
                      {sec.emphasisNote}
                    </div>
                  )}
                </section>
              ))}
            </div>
          )}

          {session.rawTranscript && (
            <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-xl p-5 no-print">
              <button
                type="button"
                onClick={() => setShowRawTranscript((v) => !v)}
                className="w-full flex items-center justify-between text-xs font-medium text-stone-700 hover:text-[#1C241E]"
              >
                <span>Xem nguyên văn lời giảng thô đã chép</span>
                {showRawTranscript ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
              {showRawTranscript && (
                <p className="mt-3 pt-3 border-t border-[#EFE8DC] text-xs leading-relaxed text-stone-600 whitespace-pre-wrap">
                  {session.rawTranscript}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
