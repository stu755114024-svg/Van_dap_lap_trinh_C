import React, { useEffect, useRef, useState } from 'react';
import {
  FileAudio,
  FileText,
  Film,
  ImagePlus,
  Loader2,
  Mic,
  Pause,
  Play,
  Sparkles,
  Square,
  Trash2,
  Upload,
} from 'lucide-react';
import type { LectureSession, UploadedSlideInput } from '../types/lecture';
import { blobToBase64, processLectureMediaFiles } from '../utils/fileHelpers';

interface CaptureWorkspaceProps {
  onSessionCreated: (session: LectureSession) => void;
  onCancel: () => void;
}

function formatSeconds(totalSec: number): string {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const CaptureWorkspace: React.FC<CaptureWorkspaceProps> = ({
  onSessionCreated,
  onCancel,
}) => {
  const [courseName, setCourseName] = useState('');
  const [sessionTitle, setSessionTitle] = useState('');
  const [lecturerName, setLecturerName] = useState('');
  const [slides, setSlides] = useState<UploadedSlideInput[]>([]);
  const [rawTranscript, setRawTranscript] = useState('');
  const [extraNotes, setExtraNotes] = useState('');

  // Recording state
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [audioLevels, setAudioLevels] = useState<number[]>(Array(16).fill(12));
  const [isTranscribingAudio, setIsTranscribingAudio] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<number | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const slideInputRef = useRef<HTMLInputElement | null>(null);
  const audioFileInputRef = useRef<HTMLInputElement | null>(null);

  // Cleanup microphone & timers on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  // Support Ctrl+V / Cmd+V screenshot paste anywhere in capture view
  useEffect(() => {
    const handlePaste = async (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      const files: File[] = [];
      for (const item of Array.from(items)) {
        if (item.kind === 'file' && item.type.startsWith('image/')) {
          const f = item.getAsFile();
          if (f) files.push(f);
        }
      }
      if (files.length > 0) {
        const { items: processed } = await processLectureMediaFiles(files);
        setSlides((prev) => [...prev, ...processed].slice(0, 16));
        setStatusNotice(`Đã dán thêm ${processed.length} ảnh slide từ clipboard.`);
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  const handleSlideUpload = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setErrorMsg(null);
    const { items, oversizedVideos, unsupportedNames } = await processLectureMediaFiles(fileList);

    if (oversizedVideos.length > 0) {
      setErrorMsg(
        `Video vượt quá giới hạn 28MB (${oversizedVideos.join(', ')}). Vui lòng nén hoặc cắt nhỏ video trước khi tải lên.`
      );
    } else if (items.length === 0 && unsupportedNames.length > 0) {
      setErrorMsg('Định dạng tệp chưa hỗ trợ. Vui lòng chọn ảnh slide, PDF hoặc video bài giảng (.mp4, .webm).');
      return;
    }

    if (items.length === 0) return;
    setSlides((prev) => [...prev, ...items].slice(0, 16));
    const hasVideo = items.some((item) => item.mimeType.startsWith('video/'));
    setStatusNotice(
      hasVideo
        ? `Đã tải lên ${items.length} tệp bài giảng (gồm video). Hệ thống sẽ đọc cả slide lẫn lời giảng trong video.`
        : `Đã tải lên ${items.length} tệp slide.`
    );
  };

  const removeSlide = (id: string) => {
    setSlides((prev) => prev.filter((s) => s.id !== id));
  };

  const transcribeBlob = async (blob: Blob, mimeType: string) => {
    setIsTranscribingAudio(true);
    setErrorMsg(null);
    setStatusNotice('Đang phiên âm lời giảng bằng tiếng Việt...');
    try {
      const audioBase64 = await blobToBase64(blob);
      const res = await fetch('/api/transcribe-audio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ audioBase64, mimeType }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Không thể phiên âm tệp âm thanh.');
      }
      setRawTranscript((prev) => {
        const trimmed = prev.trim();
        return trimmed ? `${trimmed}\n\n${data.transcript}` : data.transcript;
      });
      setStatusNotice('Đã chép xong lời giảng vào khung biên tập.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Lỗi khi phiên âm âm thanh.');
      setStatusNotice(null);
    } finally {
      setIsTranscribingAudio(false);
    }
  };

  const startRecording = async () => {
    setErrorMsg(null);
    setStatusNotice(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : MediaRecorder.isTypeSupported('audio/webm')
          ? 'audio/webm'
          : 'audio/mp4';

      const recorder = new MediaRecorder(stream, { mimeType });
      audioChunksRef.current = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          audioChunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = async () => {
        const blob = new Blob(audioChunksRef.current, { type: mimeType });
        if (streamRef.current) {
          streamRef.current.getTracks().forEach((t) => t.stop());
          streamRef.current = null;
        }
        if (audioCtxRef.current) {
          audioCtxRef.current.close().catch(() => {});
          audioCtxRef.current = null;
        }
        if (animFrameRef.current) {
          cancelAnimationFrame(animFrameRef.current);
          animFrameRef.current = null;
        }
        setAudioLevels(Array(16).fill(12));
        if (blob.size > 0) {
          await transcribeBlob(blob, mimeType);
        }
      };

      // Set up real-time level meter
      const audioCtx = new AudioContext();
      audioCtxRef.current = audioCtx;
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);
      const dataArr = new Uint8Array(analyser.frequencyBinCount);

      const updateLevels = () => {
        analyser.getByteFrequencyData(dataArr);
        const bars = Array.from({ length: 16 }, (_, idx) => {
          const val = dataArr[idx % dataArr.length] || 0;
          return Math.max(12, Math.min(100, Math.round((val / 255) * 100)));
        });
        setAudioLevels(bars);
        animFrameRef.current = requestAnimationFrame(updateLevels);
      };
      updateLevels();

      recorder.start(500);
      mediaRecorderRef.current = recorder;
      setIsRecording(true);
      setIsPaused(false);
      setElapsedSec(0);
      timerRef.current = window.setInterval(() => {
        setElapsedSec((prev) => prev + 1);
      }, 1000);
    } catch {
      setErrorMsg(
        'Không thể truy cập micro. Bạn hãy cấp quyền micro cho trình duyệt hoặc tải lên tệp ghi âm có sẵn.'
      );
    }
  };

  const togglePauseRecording = () => {
    const rec = mediaRecorderRef.current;
    if (!rec) return;
    if (isPaused) {
      rec.resume();
      setIsPaused(false);
      timerRef.current = window.setInterval(() => {
        setElapsedSec((prev) => prev + 1);
      }, 1000);
    } else {
      rec.pause();
      setIsPaused(true);
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  const stopRecording = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    const rec = mediaRecorderRef.current;
    if (rec && rec.state !== 'inactive') {
      rec.stop();
    }
    setIsRecording(false);
    setIsPaused(false);
  };

  const handleAudioFileUpload = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const file = fileList[0];
    if (file.size > 24 * 1024 * 1024) {
      setErrorMsg('Tệp âm thanh vượt quá 24MB. Vui lòng cắt nhỏ đoạn ghi âm trước khi tải lên.');
      return;
    }
    await transcribeBlob(file, file.type || 'audio/mp3');
  };

  const handleSynthesize = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (slides.length === 0 && !rawTranscript.trim() && !extraNotes.trim()) {
      setErrorMsg('Vui lòng tải lên ít nhất 1 slide hoặc nhập/ghi âm lời giảng trước khi tổng hợp.');
      return;
    }

    setIsAnalyzing(true);
    setStatusNotice('Đang phân tích slide, đối chiếu lời giảng và rút trích lưu ý thi vấn đáp...');

    try {
      const res = await fetch('/api/analyze-lecture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseName: courseName.trim() || 'Môn học chung',
          sessionTitle: sessionTitle.trim() || 'Buổi học chưa đặt tên',
          lecturerName: lecturerName.trim() || undefined,
          slides: slides.map((s) => ({
            name: s.name,
            mimeType: s.mimeType,
            base64: s.base64,
          })),
          rawTranscript: rawTranscript.trim(),
          extraNotes: extraNotes.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Không thể tổng hợp bài giảng.');
      }

      const now = new Date().toISOString();
      const newSession: LectureSession = {
        id: `session-${Date.now()}`,
        courseName: courseName.trim() || 'Môn học chung',
        sessionTitle: sessionTitle.trim() || 'Buổi học mới',
        lecturerName: lecturerName.trim() || undefined,
        createdAt: now,
        updatedAt: now,
        slideCount: data.slideNotes?.length || slides.length || 0,
        durationLabel: elapsedSec > 0 ? formatSeconds(elapsedSec) : undefined,
        rawTranscript: rawTranscript.trim(),
        summary: data.summary,
        slideNotes: data.slideNotes || [],
        cleanedLectureNotes: data.cleanedLectureNotes || [],
        oralExamTips: data.oralExamTips || {
          emphasizedPoints: [],
          predictedQuestions: [],
          trapWarnings: [],
          deliveryTips: [],
        },
      };

      onSessionCreated(newSession);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Có lỗi xảy ra khi phân tích bài giảng.');
      setStatusNotice(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <form onSubmit={handleSynthesize} className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E6DDD0] pb-5">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#1C241E]">
            Chép bài giảng & Trích xuất lưu ý vấn đáp
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Tải ảnh/PDF slide, ghi âm hoặc dán lời giảng để tạo bộ ghi chép và câu hỏi thi vấn đáp.
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-stone-600 hover:text-[#9F1239] transition-colors whitespace-nowrap shrink-0"
        >
          Quay lại sổ tay
        </button>
      </div>

      {/* Metadata fields */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#FFFDF9] border border-[#E6DDD0] rounded-xl p-5">
        <div>
          <label htmlFor="courseName" className="block text-xs font-medium text-stone-700 mb-1.5">
            Tên môn học
          </label>
          <input
            id="courseName"
            type="text"
            value={courseName}
            onChange={(e) => setCourseName(e.target.value)}
            placeholder="VD: Kỹ thuật điện"
            className="w-full rounded-lg border border-[#E6DDD0] bg-[#FAF6EE]/60 px-3.5 py-2 text-sm text-[#1C241E] placeholder:text-stone-400 focus:border-[#9F1239] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="sessionTitle" className="block text-xs font-medium text-stone-700 mb-1.5">
            Chủ đề / Tên buổi học
          </label>
          <input
            id="sessionTitle"
            type="text"
            value={sessionTitle}
            onChange={(e) => setSessionTitle(e.target.value)}
            placeholder="VD: Chương 4 - Dòng điện sin"
            className="w-full rounded-lg border border-[#E6DDD0] bg-[#FAF6EE]/60 px-3.5 py-2 text-sm text-[#1C241E] placeholder:text-stone-400 focus:border-[#9F1239] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="lecturerName" className="block text-xs font-medium text-stone-700 mb-1.5">
            Giảng viên (tuỳ chọn)
          </label>
          <input
            id="lecturerName"
            type="text"
            value={lecturerName}
            onChange={(e) => setLecturerName(e.target.value)}
            placeholder="VD: TS. Nguyễn Minh Phương"
            className="w-full rounded-lg border border-[#E6DDD0] bg-[#FAF6EE]/60 px-3.5 py-2 text-sm text-[#1C241E] placeholder:text-stone-400 focus:border-[#9F1239] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Main 2-column capture area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Slides & Extra notes */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-xl p-5 flex-1 flex flex-col">
            <div className="flex items-center justify-between gap-4 mb-3">
              <div>
                <h2 className="text-base font-semibold text-[#1C241E]">1. Nội dung Slide / Video bài giảng</h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  Chọn ảnh slide, tệp PDF hoặc video bài giảng .mp4 (tối đa 28MB/video) hoặc nhấn Ctrl+V dán ảnh.
                </p>
              </div>
              <button
                type="button"
                onClick={() => slideInputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E6DDD0] bg-[#FAF6EE] px-3.5 py-2 text-xs font-medium text-stone-800 hover:bg-[#F3EDE2] transition-colors whitespace-nowrap shrink-0"
              >
                <ImagePlus className="w-4 h-4 text-[#166534]" />
                Chọn tệp
              </button>
              <input
                ref={slideInputRef}
                type="file"
                accept="image/*,application/pdf,video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov,.m4v"
                multiple
                className="hidden"
                onChange={(e) => handleSlideUpload(e.target.files)}
              />
            </div>

            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleSlideUpload(e.dataTransfer.files);
              }}
              className="mt-2 flex-1 rounded-lg border border-dashed border-[#D8CBB8] bg-[#FAF6EE]/60 p-4 flex flex-col justify-center"
            >
              {slides.length === 0 ? (
                <div className="text-center py-8">
                  <Upload className="w-7 h-7 text-[#166534]/70 mx-auto mb-2" />
                  <p className="text-sm font-medium text-[#1C241E]">
                    Kéo thả ảnh slide, file PDF hoặc video .mp4 vào đây
                  </p>
                  <p className="text-xs text-stone-500 mt-1">
                    Hỗ trợ ảnh chụp bảng, PowerPoint xuất PDF, hoặc video ghi màn hình bài giảng
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {slides.map((s, idx) => (
                    <div
                      key={s.id}
                      className="relative group rounded-lg border border-[#E6DDD0] bg-[#FFFDF9] overflow-hidden"
                    >
                      {s.previewUrl ? (
                        <img
                          src={s.previewUrl}
                          alt={s.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-24 object-cover"
                        />
                      ) : s.mimeType.startsWith('video/') ? (
                        <div className="w-full h-24 flex flex-col items-center justify-center bg-[#1C241E] text-white px-2 text-center">
                          <Film className="w-6 h-6 text-amber-300 mb-1" />
                          <span className="text-[11px] font-medium line-clamp-1">
                            {s.name}
                          </span>
                          {s.sizeBytes && (
                            <span className="text-[10px] font-mono tabular-nums text-stone-300 mt-0.5">
                              {(s.sizeBytes / (1024 * 1024)).toFixed(1)} MB
                            </span>
                          )}
                        </div>
                      ) : (
                        <div className="w-full h-24 flex flex-col items-center justify-center bg-[#FAF6EE] px-2 text-center">
                          <FileText className="w-6 h-6 text-[#9F1239] mb-1" />
                          <span className="text-[11px] font-medium text-[#1C241E] line-clamp-2">
                            {s.name}
                          </span>
                        </div>
                      )}
                      <div className="px-2 py-1.5 flex items-center justify-between gap-1 border-t border-[#EFE8DC]">
                        <span className="text-[11px] font-mono tabular-nums text-stone-500 truncate">
                          #{String(idx + 1).padStart(2, '0')} · {s.name}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeSlide(s.id)}
                          aria-label={`Xóa ${s.name}`}
                          className="p-1 text-stone-400 hover:text-[#9F1239] transition-colors shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-4">
              <label htmlFor="extraNotes" className="block text-xs font-medium text-stone-700 mb-1.5">
                Ghi chú nhanh của bạn trên lớp (tuỳ chọn)
              </label>
              <textarea
                id="extraNotes"
                rows={2}
                value={extraNotes}
                onChange={(e) => setExtraNotes(e.target.value)}
                placeholder="VD: Thầy nhắc kỹ phần đổi số phức và bấm máy tính khi thi vấn đáp..."
                className="w-full rounded-lg border border-[#E6DDD0] bg-[#FAF6EE]/60 px-3.5 py-2 text-sm text-[#1C241E] placeholder:text-stone-400 focus:border-[#9F1239] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Right: Lecture Speech Recorder & Transcript */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-xl p-5 flex-1 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div>
                <h2 className="text-base font-semibold text-[#1C241E]">2. Lời giảng trên lớp</h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  Ghi âm trực tiếp, tải tệp ghi âm hoặc dán lời giảng để đối chiếu với slide.
                </p>
              </div>
              <button
                type="button"
                disabled={isRecording || isTranscribingAudio}
                onClick={() => audioFileInputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E6DDD0] bg-[#FAF6EE] px-3.5 py-2 text-xs font-medium text-stone-800 hover:bg-[#F3EDE2] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
              >
                <FileAudio className="w-4 h-4 text-[#166534]" />
                Tải file ghi âm
              </button>
              <input
                ref={audioFileInputRef}
                type="file"
                accept="audio/*"
                className="hidden"
                onChange={(e) => handleAudioFileUpload(e.target.files)}
              />
            </div>

            {/* Audio Recorder Control Bar */}
            <div className="rounded-lg border border-[#E6DDD0] bg-[#FAF6EE]/80 p-3.5 mb-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  {!isRecording ? (
                    <button
                      type="button"
                      disabled={isTranscribingAudio}
                      onClick={startRecording}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#166534] px-4 py-2 text-xs font-medium text-white hover:bg-[#14532D] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mic className="w-4 h-4" />
                      Bắt đầu ghi âm lời giảng
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={togglePauseRecording}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0"
                      >
                        {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                        {isPaused ? 'Tiếp tục' : 'Tạm dừng'}
                      </button>
                      <button
                        type="button"
                        onClick={stopRecording}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#9F1239] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#881337] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Square className="w-3.5 h-3.5" />
                        Dừng & Chép lời
                      </button>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-end gap-0.5 h-5" aria-hidden="true">
                    {audioLevels.map((lvl, idx) => (
                      <span
                        key={idx}
                        style={{ height: `${lvl}%` }}
                        className={`w-1 rounded-sm transition-all duration-100 ${
                          isRecording && !isPaused ? 'bg-[#166534]' : 'bg-stone-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-sm font-medium tabular-nums text-stone-700">
                    {formatSeconds(elapsedSec)}
                  </span>
                </div>
              </div>

              {isTranscribingAudio && (
                <div className="mt-2.5 flex items-center gap-2 text-xs text-[#166534] font-medium">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Đang chép lời giảng từ đoạn ghi âm...
                </div>
              )}
            </div>

            <label htmlFor="rawTranscript" className="block text-xs font-medium text-stone-700 mb-1.5">
              Văn bản lời giảng (tự động chép từ ghi âm hoặc dán trực tiếp)
            </label>
            <textarea
              id="rawTranscript"
              value={rawTranscript}
              onChange={(e) => setRawTranscript(e.target.value)}
              placeholder="Nội dung lời giảng sau khi ghi âm sẽ tự động hiển thị tại đây. Bạn cũng có thể tự gõ hoặc dán lời giảng thô từ lớp học..."
              className="flex-1 min-h-[210px] w-full rounded-lg border border-[#E6DDD0] bg-[#FAF6EE]/60 px-3.5 py-2.5 text-sm leading-relaxed text-[#1C241E] placeholder:text-stone-400 focus:border-[#9F1239] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Feedback & Primary Submit Bar */}
      {(errorMsg || statusNotice) && (
        <div
          className={`rounded-lg border px-4 py-3 text-sm ${
            errorMsg
              ? 'border-red-200 bg-red-50 text-red-800'
              : 'border-emerald-200 bg-emerald-50 text-[#166534]'
          }`}
        >
          {errorMsg || statusNotice}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-xs text-stone-500">
          Hệ thống tự động đối chiếu slide với lời giảng để tìm ý giảng viên nhấn mạnh và bộ câu hỏi vấn đáp.
        </p>
        <button
          type="submit"
          disabled={isAnalyzing || isTranscribingAudio || isRecording}
          className="inline-flex items-center gap-2 rounded-lg bg-[#9F1239] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#881337] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Đang tổng hợp bài giảng...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              Tổng hợp Slide, Lời giảng & Lưu ý Vấn đáp
            </>
          )}
        </button>
      </div>
    </form>
  );
};
