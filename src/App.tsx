import React, { useEffect, useMemo, useState } from 'react';
import { BookMarked, Plus, Search, Snowflake } from 'lucide-react';
import { CaptureWorkspace } from './components/CaptureWorkspace';
import {
  NoelBrandMark,
  NoelFestiveCorner,
  NoelHollyAccent,
  NoelSantaHat,
  SnowfallOverlay,
} from './components/NoelDecorations';
import { OralPracticeView } from './components/OralPracticeView';
import { SessionDetailView } from './components/SessionDetailView';
import { SAMPLE_SESSIONS } from './data/sampleSessions';
import type { LectureSession } from './types/lecture';

const STORAGE_KEY = 'so_tay_van_dap_sessions_v16';
const PREV_STORAGE_KEYS = [
  'so_tay_van_dap_sessions_v15',
  'so_tay_van_dap_sessions_v14',
  'so_tay_van_dap_sessions_v13',
  'so_tay_van_dap_sessions_v12',
  'so_tay_van_dap_sessions_v11',
  'so_tay_van_dap_sessions_v10',
  'so_tay_van_dap_sessions_v9',
  'so_tay_van_dap_sessions_v8',
  'so_tay_van_dap_sessions_v7',
  'so_tay_van_dap_sessions_v6',
  'so_tay_van_dap_sessions_v5',
  'so_tay_van_dap_sessions_v4',
  'so_tay_van_dap_sessions_v3',
  'so_tay_van_dap_sessions_v2',
  'so_tay_van_dap_sessions_v1',
];
const UPDATED_SAMPLE_IDS = new Set([
  'c-programming-oral-review-part1',
  'c-programming-kdl-bt-part1',
  'c-programming-kdl-bt-part2',
  'c-programming-kdl-bt-part3',
  'electrical-eng-sin-part1',
  'electrical-eng-kncb-part1',
]);
const REMOVED_SAMPLE_IDS = new Set([
  'sample-psychology-memory',
  'sample-microeconomics-elasticity',
  'electrical-eng-bt1-kncb',
]);

const LEGACY_Q_TO_DE: Record<string, string[]> = {
  'c-q1': ['c-de-05'],
  'c-q2': ['c-de-09', 'c-de-13'],
  'c-q3': ['c-de-11'],
  'c-q4': ['c-de-14'],
  'c-q5': ['c-de-19'],
  'c-q6': ['c-de-21'],
  'c-q7': ['c-de-23'],
  'c-q8': ['c-de-24', 'c-de-25'],
  'c-q9': ['c-de-33', 'c-de-34'],
  'c-q10': ['c-de-31'],
  'c-q11': ['c-de-35', 'c-de-36', 'c-de-37'],
  'c-q12': ['c-de-38', 'c-de-39', 'c-de-40'],
};

function mergeSampleUpdate(existing: LectureSession[]): LectureSession[] {
  const filteredExisting = existing.filter((s) => !REMOVED_SAMPLE_IDS.has(s.id));
  const hydratedById = new Map<string, LectureSession>();

  for (const sampleId of UPDATED_SAMPLE_IDS) {
    const updatedSample = SAMPLE_SESSIONS.find((s) => s.id === sampleId);
    if (!updatedSample) continue;

    const existingSample = filteredExisting.find((s) => s.id === sampleId);
    const masteredIds = new Set<string>();
    existingSample?.oralExamTips?.predictedQuestions?.forEach((q) => {
      if (q.mastered) {
        masteredIds.add(q.id);
        if (sampleId === 'c-programming-oral-review-part1') {
          (LEGACY_Q_TO_DE[q.id] || []).forEach((mapped) => masteredIds.add(mapped));
        }
      }
    });
    if (sampleId === 'electrical-eng-kncb-part1') {
      const legacyBt1 = existing.find((s) => s.id === 'electrical-eng-bt1-kncb');
      legacyBt1?.oralExamTips?.predictedQuestions?.forEach((q) => {
        if (q.mastered) masteredIds.add(q.id);
      });
    }

    hydratedById.set(sampleId, {
      ...updatedSample,
      oralExamTips: {
        ...updatedSample.oralExamTips,
        predictedQuestions: updatedSample.oralExamTips.predictedQuestions.map((q) =>
          masteredIds.has(q.id) ? { ...q, mastered: true } : q
        ),
      },
    });
  }

  const existingIds = new Set(filteredExisting.map((s) => s.id));
  const missingSamples = SAMPLE_SESSIONS.filter((s) => !existingIds.has(s.id));

  const updatedExisting = filteredExisting.map((s) => hydratedById.get(s.id) ?? s);

  return [...missingSamples, ...updatedExisting];
}

type AppMode = 'detail' | 'capture' | 'practice';

export default function App() {
  const [sessions, setSessions] = useState<LectureSession[]>(() => {
    try {
      const savedV3 = localStorage.getItem(STORAGE_KEY);
      if (savedV3) {
        const parsed = JSON.parse(savedV3);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
      for (const prevKey of PREV_STORAGE_KEYS) {
        const savedPrev = localStorage.getItem(prevKey);
        if (savedPrev) {
          const parsedPrev = JSON.parse(savedPrev);
          if (Array.isArray(parsedPrev) && parsedPrev.length > 0) {
            return mergeSampleUpdate(parsedPrev);
          }
        }
      }
    } catch {
      // Ignore storage read errors and fall back to sample sessions
    }
    return SAMPLE_SESSIONS;
  });

  const [selectedId, setSelectedId] = useState<string>(() => sessions[0]?.id || '');
  const [mode, setMode] = useState<AppMode>('detail');
  const [practiceQuestionId, setPracticeQuestionId] = useState<string | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<string>('all');
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [showSnow, setShowSnow] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('so_tay_van_dap_noel_snow');
      return saved !== 'false';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('so_tay_van_dap_noel_snow', String(showSnow));
    } catch {
      // Ignore storage errors
    }
  }, [showSnow]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    } catch {
      // Ignore quota errors
    }
  }, [sessions]);

  const courses = useMemo(() => {
    const set = new Set<string>();
    sessions.forEach((s) => set.add(s.courseName));
    return Array.from(set);
  }, [sessions]);

  const filteredSessions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sessions.filter((s) => {
      if (selectedCourse !== 'all' && s.courseName !== selectedCourse) return false;
      if (!q) return true;
      return (
        s.sessionTitle.toLowerCase().includes(q) ||
        s.courseName.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.oralExamTips.predictedQuestions.some((pq) => pq.question.toLowerCase().includes(q))
      );
    });
  }, [sessions, searchQuery, selectedCourse]);

  const activeSession = useMemo(
    () => sessions.find((s) => s.id === selectedId) || sessions[0] || null,
    [sessions, selectedId]
  );

  const handleSessionCreated = (newSession: LectureSession) => {
    setSessions((prev) => [newSession, ...prev]);
    setSelectedId(newSession.id);
    setSelectedCourse('all');
    setSearchQuery('');
    setMode('detail');
  };

  const handleToggleMastered = (sessionId: string, questionId: string) => {
    setSessions((prev) =>
      prev.map((s) => {
        if (s.id !== sessionId) return s;
        return {
          ...s,
          updatedAt: new Date().toISOString(),
          oralExamTips: {
            ...s.oralExamTips,
            predictedQuestions: s.oralExamTips.predictedQuestions.map((q) =>
              q.id === questionId ? { ...q, mastered: !q.mastered } : q
            ),
          },
        };
      })
    );
  };

  const handleDeleteRequest = (sessionId: string) => {
    setPendingDeleteId(sessionId);
  };

  const confirmDeleteSession = () => {
    if (!pendingDeleteId) return;
    const remaining = sessions.filter((s) => s.id !== pendingDeleteId);
    setSessions(remaining);
    if (selectedId === pendingDeleteId) {
      setSelectedId(remaining[0]?.id || '');
    }
    setPendingDeleteId(null);
    if (remaining.length === 0) {
      setMode('capture');
    }
  };

  const handleRestoreSamples = () => {
    setSessions((prev) => {
      const existingIds = new Set(prev.map((s) => s.id));
      const missing = SAMPLE_SESSIONS.filter((sample) => !existingIds.has(sample.id));
      return [...prev, ...missing];
    });
    if (!activeSession && SAMPLE_SESSIONS[0]) {
      setSelectedId(SAMPLE_SESSIONS[0].id);
      setMode('detail');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C241E] relative">
      <SnowfallOverlay enabled={showSnow} />

      {/* Subtle festive Noel hairline trim */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#166534] via-[#9F1239] to-[#B45309] no-print relative z-40"
      />

      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-[#FFFDF9]/95 backdrop-blur-xs border-b border-[#E6DDD0] no-print">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              if (activeSession) {
                setMode('detail');
              } else {
                setMode('capture');
              }
            }}
            className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-[#1C241E] whitespace-nowrap shrink-0 text-left"
          >
            <NoelBrandMark className="w-5 h-5 shrink-0" />
            <span>Sổ Tay Vấn Đáp</span>
          </button>

          {/* Zone 2: Concise single-line navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
            <button
              type="button"
              onClick={() => activeSession && setMode('detail')}
              className={`hover:text-[#1C241E] transition-colors whitespace-nowrap shrink-0 ${
                mode === 'detail' ? 'text-[#9F1239] underline underline-offset-8 decoration-2' : ''
              }`}
            >
              Sổ tay bài giảng
            </button>
            <button
              type="button"
              onClick={() => setMode('capture')}
              className={`hover:text-[#1C241E] transition-colors whitespace-nowrap shrink-0 ${
                mode === 'capture' ? 'text-[#9F1239] underline underline-offset-8 decoration-2' : ''
              }`}
            >
              Chép bài mới
            </button>
            <button
              type="button"
              disabled={!activeSession}
              onClick={() => {
                if (activeSession) {
                  setPracticeQuestionId(undefined);
                  setMode('practice');
                }
              }}
              className={`hover:text-[#1C241E] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 ${
                mode === 'practice' ? 'text-[#9F1239] underline underline-offset-8 decoration-2' : ''
              }`}
            >
              Luyện vấn đáp
            </button>
            <button
              type="button"
              onClick={handleRestoreSamples}
              className="hover:text-[#1C241E] transition-colors whitespace-nowrap shrink-0"
            >
              Bài mẫu
            </button>
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setMode('capture')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#9F1239] px-4 py-2 text-xs font-semibold text-white hover:bg-[#881337] transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              Chép buổi học mới
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <div className="relative z-20 flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 flex flex-col lg:flex-row gap-6">
        {/* Sidebar: Course & Lecture Library */}
        <aside className="w-full lg:w-72 shrink-0 no-print">
          <div className="lg:sticky lg:top-[5.25rem] lg:h-[calc(100dvh-6.75rem)] flex flex-col gap-3">
            <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-xl p-4 flex flex-col gap-3.5 min-h-0 flex-1 overflow-hidden">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EFE8DC] shrink-0">
                <div className="flex items-center gap-1.5">
                  <NoelHollyAccent className="w-5 h-3.5 shrink-0" />
                  <h2 className="text-sm font-semibold text-[#1C241E]">Thư viện môn học</h2>
                </div>
                <span className="font-mono text-xs tabular-nums text-stone-500">
                  {sessions.length} buổi
                </span>
              </div>

              <div className="relative shrink-0">
                <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm môn, từ khóa vấn đáp..."
                  className="w-full rounded-lg border border-[#E6DDD0] bg-[#FAF6EE] pl-8 pr-3 py-1.5 text-xs text-[#1C241E] placeholder:text-stone-400 focus:border-[#9F1239] focus:bg-white focus:outline-none"
                />
              </div>

              {courses.length > 1 && (
                <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F3EDE2] rounded-lg shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedCourse('all')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      selectedCourse === 'all'
                        ? 'bg-white text-[#9F1239] shadow-xs'
                        : 'text-stone-600 hover:text-[#1C241E]'
                    }`}
                  >
                    Tất cả
                  </button>
                  {courses.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setSelectedCourse(c)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors truncate max-w-[140px] ${
                        selectedCourse === c
                          ? 'bg-white text-[#9F1239] shadow-xs'
                          : 'text-stone-600 hover:text-[#1C241E]'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}

              <div className="divide-y divide-[#EFE8DC] flex-1 min-h-0 max-h-[340px] lg:max-h-none overflow-y-auto overscroll-contain sidebar-scroll pr-1">
                {filteredSessions.length === 0 ? (
                  <div className="py-6 text-center text-xs text-stone-500">
                    Không tìm thấy buổi học phù hợp.
                  </div>
                ) : (
                  filteredSessions.map((item) => {
                    const isActive = mode !== 'capture' && activeSession?.id === item.id;
                    const qCount = item.oralExamTips.predictedQuestions.length;
                    const mastered = item.oralExamTips.predictedQuestions.filter(
                      (q) => q.mastered
                    ).length;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(item.id);
                          setMode('detail');
                        }}
                        className={`w-full text-left py-3 px-2.5 rounded-lg transition-colors ${
                          isActive ? 'bg-[#FDF2F4]' : 'hover:bg-[#F7F2E8]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px] text-stone-500">
                          <span className="truncate font-medium text-[#166534]">{item.courseName}</span>
                          <span className="font-mono tabular-nums shrink-0">
                            {mastered}/{qCount} câu
                          </span>
                        </div>
                        <p
                          className={`mt-1 text-sm font-medium leading-snug line-clamp-2 ${
                            isActive ? 'text-[#881337]' : 'text-[#1C241E]'
                          }`}
                        >
                          {item.sessionTitle}
                        </p>
                        <div className="mt-1 text-[11px] text-stone-500 font-mono tabular-nums">
                          {item.slideCount} slide · {new Date(item.createdAt).toLocaleDateString('vi-VN')}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>

              <div className="pt-3 border-t border-[#EFE8DC] flex items-center justify-between gap-2 shrink-0">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-stone-500">
                  <NoelSantaHat className="w-4 h-4 shrink-0" />
                  <span>Giáng sinh an lành</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowSnow((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-md border border-[#E6DDD0] bg-[#FAF6EE] px-2 py-1 text-[11px] font-medium text-stone-700 hover:border-[#9F1239]/40 hover:text-[#9F1239] transition-colors whitespace-nowrap shrink-0"
                >
                  <Snowflake className="w-3 h-3 text-[#166534]" />
                  {showSnow ? 'Tắt tuyết' : 'Bật tuyết'}
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-[#E6DDD0] bg-[#FFFDF9] p-2 overflow-hidden shrink-0 hidden [@media(min-height:740px)]:block">
              <NoelFestiveCorner className="w-full h-auto" />
            </div>
          </div>
        </aside>

        {/* Main Viewport */}
        <main className="flex-1 min-w-0">
          {pendingDeleteId && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-5 py-4 flex flex-wrap items-center justify-between gap-4 no-print">
              <p className="text-sm text-red-900">
                Bạn chắc chắn muốn xóa buổi học này khỏi sổ tay?
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setPendingDeleteId(null)}
                  className="rounded-lg border border-red-200 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={confirmDeleteSession}
                  className="rounded-lg bg-[#9F1239] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#881337]"
                >
                  Xóa vĩnh viễn
                </button>
              </div>
            </div>
          )}

          {mode === 'capture' && (
            <CaptureWorkspace
              onSessionCreated={handleSessionCreated}
              onCancel={() => {
                if (activeSession) setMode('detail');
              }}
            />
          )}

          {mode === 'detail' && activeSession && (
            <SessionDetailView
              session={activeSession}
              onToggleMastered={handleToggleMastered}
              onStartOralPractice={(qId) => {
                setPracticeQuestionId(qId);
                setMode('practice');
              }}
              onDeleteSession={handleDeleteRequest}
            />
          )}

          {mode === 'practice' && activeSession && (
            <OralPracticeView
              session={activeSession}
              initialQuestionId={practiceQuestionId}
              onToggleMastered={handleToggleMastered}
              onBackToSession={() => setMode('detail')}
            />
          )}

          {mode !== 'capture' && !activeSession && (
            <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-xl p-10 text-center">
              <BookMarked className="w-8 h-8 text-[#166534] mx-auto mb-3" />
              <h2 className="text-lg font-semibold text-[#1C241E]">Sổ tay chưa có buổi học nào</h2>
              <p className="mt-1 text-sm text-stone-600 max-w-md mx-auto">
                Hãy tải slide bài giảng hoặc ghi âm lời giảng để tổng hợp ghi chép và lưu ý thi vấn đáp.
              </p>
              <button
                type="button"
                onClick={() => setMode('capture')}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#9F1239] px-4 py-2 text-xs font-semibold text-white hover:bg-[#881337]"
              >
                <Plus className="w-4 h-4" />
                Chép buổi học đầu tiên
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
