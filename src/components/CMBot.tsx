import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUp,
  Mail,
  MessageCircle,
  MessageSquare,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CM_SUGGESTED_QUESTIONS } from '../data/knowledgeBase';
import { getWhatsAppHref, PROFILE } from '../data/profile';
import { CMMonogram } from './CMMonogram';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isError?: boolean;
  isUnconfigured?: boolean;
}

interface CMBotProps {
  open: boolean;
  onOpenChange: (next: boolean) => void;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hello! I'm CM's Bot, the official portfolio assistant for Chandramohan M. Ask me about his Generative AI skills, featured projects, startup leadership at Intraneurals Infotech, education, or how to get in touch.",
};

export function CMBot({ open, onOpenChange }: CMBotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiStatusChecked, setAiStatusChecked] = useState(false);
  const [aiConfigured, setAiConfigured] = useState(true);

  const scrollEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const timeout = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 180);

    if (!aiStatusChecked) {
      fetch('/api/health')
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && typeof data.aiConfigured === 'boolean') {
            setAiConfigured(data.aiConfigured);
          }
          setAiStatusChecked(true);
        })
        .catch(() => {
          setAiStatusChecked(true);
        });
    }

    return () => window.clearTimeout(timeout);
  }, [open, aiStatusChecked]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now().toString(36)}`,
      role: 'user',
      content: text,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    const historyPayload = nextMessages
      .filter((m) => m.id !== 'welcome' && !m.isError)
      .slice(-14)
      .map((m) => ({ role: m.role, content: m.content }));

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: historyPayload }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const isUnconfigured = data?.code === 'AI_UNCONFIGURED';
        if (isUnconfigured) {
          setAiConfigured(false);
        }
        setMessages((prev) => [
          ...prev,
          {
            id: `e_${Date.now().toString(36)}`,
            role: 'assistant',
            content:
              typeof data?.error === 'string'
                ? data.error
                : "I couldn't reach the Gemini backend right now. Please try again shortly or reach Chandramohan directly.",
            isError: true,
            isUnconfigured,
          },
        ]);
        return;
      }

      const replyText =
        typeof data?.reply === 'string' && data.reply.trim().length > 0
          ? data.reply.trim()
          : 'Please reach out to Chandramohan directly for more details.';

      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now().toString(36)}`,
          role: 'assistant',
          content: replyText,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e_${Date.now().toString(36)}`,
          role: 'assistant',
          content:
            'Unable to connect to the server right now. You can contact Chandramohan directly at chandramohan.cm.in@gmail.com or via WhatsApp.',
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleClear = () => {
    setMessages([WELCOME_MESSAGE]);
    setInput('');
  };

  const showSuggestions = messages.length <= 2 && !loading;

  return (
    <>
      {/* Floating Bottom-Right Trigger */}
      <AnimatePresence>
        {!open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6"
          >
            <button
              type="button"
              onClick={() => onOpenChange(true)}
              aria-label="Open CM's Bot AI Assistant"
              className="group flex min-h-12 items-center gap-3 rounded-xl border border-[#38BDF8]/45 bg-[#0D1422]/95 px-4 py-2.5 text-left text-[#F8FAFC] shadow-[0_14px_40px_rgba(0,0,0,0.6)] backdrop-blur-md transition-colors hover:border-[#38BDF8] hover:bg-[#111A2C] cursor-pointer"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#38BDF8]/15 text-[#38BDF8]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="pr-1">
                <div className="font-display text-xs font-semibold leading-tight text-[#F8FAFC]">
                  CM&apos;s Bot
                </div>
                <div className="text-[11px] leading-tight text-[#94A3B8]">
                  Ask anything about CM.
                </div>
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Conversational Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="CM's Bot — Personal AI Assistant"
            className="fixed inset-x-3 bottom-3 z-50 flex h-[min(78vh,620px)] flex-col overflow-hidden rounded-2xl border border-slate-700/90 bg-[#0D1422] shadow-[0_24px_70px_rgba(0,0,0,0.75)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[420px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 bg-[#070B14]/90 px-4 py-3.5">
              <div className="flex items-center gap-3">
                <CMMonogram className="h-8 w-8 shrink-0" />
                <div>
                  <h2 className="font-display text-sm font-semibold text-[#F8FAFC]">
                    CM&apos;s Bot
                  </h2>
                  <p className="text-[11px] text-[#94A3B8]">Ask anything about CM.</p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleClear}
                  title="Clear conversation"
                  aria-label="Clear conversation"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#94A3B8] transition-colors hover:bg-slate-800 hover:text-[#F8FAFC] cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  title="Close assistant"
                  aria-label="Close CM's Bot"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#94A3B8] transition-colors hover:bg-slate-800 hover:text-[#F8FAFC] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Notice banner if live AI key is not yet configured */}
            {aiStatusChecked && !aiConfigured && (
              <div className="flex items-start gap-2.5 border-b border-amber-500/25 bg-amber-500/10 px-4 py-2.5 text-[11px] text-amber-200">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
                <span>
                  Server-side <code className="font-mono">GEMINI_API_KEY</code> is not configured yet. Configure it in Settings &gt; Secrets to enable live Gemini responses.
                </span>
              </div>
            )}

            {/* Message Thread */}
            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                        isUser
                          ? 'bg-[#38BDF8] text-[#070B14] font-medium rounded-br-md'
                          : msg.isError
                            ? 'border border-amber-500/30 bg-[#070B14] text-amber-100 rounded-bl-md'
                            : 'border border-slate-800 bg-[#070B14] text-[#F8FAFC] rounded-bl-md'
                      }`}
                    >
                      {msg.content}

                      {msg.isError && (
                        <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-800 pt-2.5">
                          <a
                            href={`mailto:${PROFILE.social.email}`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#38BDF8] hover:underline"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Email CM</span>
                          </a>
                          <span className="text-slate-600">·</span>
                          <a
                            href={getWhatsAppHref(PROFILE.social)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#22D3EE] hover:underline"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>WhatsApp</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Typing Indicator */}
              {loading && (
                <div className="flex items-start" aria-live="polite" aria-label="CM's Bot is typing">
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-slate-800 bg-[#070B14] px-4 py-3">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#38BDF8] [animation-delay:-0.25s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#38BDF8] [animation-delay:-0.12s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#38BDF8]" />
                  </div>
                </div>
              )}

              {/* Suggested Questions */}
              {showSuggestions && (
                <div className="pt-2">
                  <p className="mb-2 text-[11px] font-medium text-[#94A3B8]">
                    Suggested questions
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {CM_SUGGESTED_QUESTIONS.map((question) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() => void sendMessage(question)}
                        className="rounded-lg border border-slate-800 bg-[#070B14] px-3 py-1.5 text-left text-xs text-[#F8FAFC]/90 transition-colors hover:border-[#38BDF8]/60 hover:text-[#38BDF8] cursor-pointer"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-slate-800 bg-[#070B14]/90 p-3"
            >
              <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0D1422] px-3 py-1.5 focus-within:border-[#38BDF8]/70">
                <MessageSquare className="h-4 w-4 shrink-0 text-[#94A3B8]" aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={loading}
                  maxLength={500}
                  placeholder="Ask about CM's projects, skills, or experience..."
                  aria-label="Ask CM's Bot a question"
                  className="min-h-9 flex-1 bg-transparent text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label="Send message"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8] text-[#070B14] transition-colors hover:bg-[#7DD3FC] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
