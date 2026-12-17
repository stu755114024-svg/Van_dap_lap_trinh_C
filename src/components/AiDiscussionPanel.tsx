import React, { useEffect, useRef, useState } from 'react';
import { Loader2, MessageSquare, RotateCcw, Send } from 'lucide-react';
import type {
  AiChatMessage,
  LectureSession,
  OralEvaluationResult,
  PredictedQuestion,
} from '../types/lecture';
import { answerLectureQuestionFree } from '../utils/freeLectureAssistant';

interface AiDiscussionPanelProps {
  session: LectureSession;
  focusedQuestion?: PredictedQuestion;
  latestEvaluation?: OralEvaluationResult | null;
  studentDraftAnswer?: string;
}

export const AiDiscussionPanel: React.FC<AiDiscussionPanelProps> = ({
  session,
  focusedQuestion,
  latestEvaluation,
  studentDraftAnswer,
}) => {
  const threadKey = `${session.id}::${focusedQuestion?.id || 'session'}`;
  const threadsRef = useRef<Map<string, AiChatMessage[]>>(new Map());
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  const [messages, setMessages] = useState<AiChatMessage[]>(() => threadsRef.current.get(threadKey) || []);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    setMessages(threadsRef.current.get(threadKey) || []);
    setInput('');
  }, [threadKey]);

  useEffect(() => {
    threadsRef.current.set(threadKey, messages);
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, threadKey]);

  const starterPrompts = focusedQuestion
    ? [
        'Giải thích từng bước dàn ý câu hỏi này',
        'Chỉ giúp mình cách tránh bẫy ở câu này',
        'Gợi ý cách nói trôi chảy trong 30 giây',
      ]
    : [
        'Tóm tắt trọng tâm buổi học & lỗi hay mất điểm',
        'Tổng hợp công thức / cú pháp cần nhớ nhất',
        session.courseName.toLowerCase().includes('điện')
          ? 'Giải thích lại quy trình đổi sang số phức và bù tụ'
          : 'Thầy cô hay hỏi xoáy ở chủ đề nào nhất?',
      ];

  const sendMessage = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || isSending) return;

    const userMsg: AiChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: query,
      createdAt: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!textToSend) setInput('');
    setIsSending(true);

    try {
      const res = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session,
          userMessage: query,
          history: messages.slice(-6).map((m) => ({ role: m.role, content: m.content })),
          focusedQuestion,
          latestEvaluation,
          studentDraftAnswer,
        }),
      });

      let replyText = '';
      if (res.ok) {
        const data = await res.json();
        replyText = (data.reply || '').trim();
      }

      if (!replyText) {
        replyText = answerLectureQuestionFree({
          session,
          userMessage: query,
          history: messages.slice(-6).map((m) => ({ role: m.role, content: m.content })),
          focusedQuestion,
          latestEvaluation,
          studentDraftAnswer,
        });
      }

      const aiMsg: AiChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: replyText,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      const fallbackReply = answerLectureQuestionFree({
        session,
        userMessage: query,
        history: messages.slice(-6).map((m) => ({ role: m.role, content: m.content })),
        focusedQuestion,
        latestEvaluation,
        studentDraftAnswer,
      });
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: fallbackReply,
          createdAt: new Date().toISOString(),
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const clearThread = () => {
    threadsRef.current.delete(threadKey);
    setMessages([]);
  };

  return (
    <div className="bg-[#FFFDF9] border border-[#E6DDD0] rounded-xl p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#EFE8DC]">
        <div>
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-[#166534] shrink-0" />
            <h3 className="text-sm font-semibold text-[#1C241E]">
              {focusedQuestion ? 'Trao đổi cùng AI về câu hỏi này' : 'Trao đổi cùng AI về bài giảng'}
            </h3>
          </div>
          <p className="mt-0.5 text-xs text-stone-500">
            {focusedQuestion
              ? 'Hỏi lại bước giải, từ khóa, bẫy dễ sai hoặc nhờ gợi ý cách diễn đạt miệng.'
              : 'Hỏi đáp trực tiếp theo nội dung slide, lời giảng đã chép và trọng tâm thi vấn đáp.'}
          </p>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={clearThread}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6DDD0] bg-white px-2.5 py-1.5 text-xs font-medium text-stone-600 hover:bg-[#FAF6EE] hover:text-[#1C241E] whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Làm mới
          </button>
        )}
      </div>

      {/* Starter prompt suggestions */}
      <div className="flex flex-wrap gap-2">
        {starterPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={isSending}
            onClick={() => void sendMessage(prompt)}
            className="rounded-lg border border-[#E6DDD0] bg-[#FAF6EE] px-3 py-1.5 text-xs font-medium text-stone-700 hover:border-rose-300 hover:bg-rose-50 hover:text-[#9F1239] transition-colors text-left"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Conversation messages */}
      {messages.length > 0 && (
        <div className="max-h-[380px] overflow-y-auto space-y-3 rounded-lg border border-[#E6DDD0] bg-[#FAF6EE]/60 p-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-[#9F1239] text-white'
                    : 'bg-white border border-[#E6DDD0] text-[#1C241E]'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {isSending && (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#E6DDD0] bg-white px-4 py-2.5 text-xs text-stone-500">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#9F1239]" />
                Đang tổng hợp câu trả lời...
              </div>
            </div>
          )}
          <div ref={scrollEndRef} />
        </div>
      )}

      {/* Input box */}
      <div className="flex items-end gap-2">
        <textarea
          rows={2}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              void sendMessage();
            }
          }}
          placeholder={
            focusedQuestion
              ? 'Hỏi AI về câu hỏi đang luyện (Enter để gửi, Shift+Enter để xuống dòng)...'
              : 'Đặt câu hỏi về bài giảng, ví dụ: "Giải thích Bài 7" hoặc "Đề 15 có bẫy gì?"...'
          }
          className="flex-1 rounded-lg border border-[#E6DDD0] bg-[#FAF6EE]/60 px-3.5 py-2 text-sm text-[#1C241E] placeholder:text-stone-400 focus:border-[#9F1239] focus:bg-white focus:outline-none resize-none"
        />
        <button
          type="button"
          disabled={isSending || !input.trim()}
          onClick={() => void sendMessage()}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#9F1239] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#881337] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
        >
          {isSending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
          Gửi
        </button>
      </div>
    </div>
  );
};
