import { useEffect, useRef, useState } from 'react';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import {
  usePortfolioActions,
  type PortfolioToolCall,
} from '../../context/PortfolioActionsContext';
import { runLocalGroundedAssistant } from './localPortfolioResponder';

interface MessageItem {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  actions?: string[];
}

const SUGGESTED_PROMPTS = [
  'Show me your backend work',
  'Switch to Emerald',
  'Day mode',
  'Open resume',
];

const PROXY_URL = import.meta.env.VITE_AI_PROXY_URL as string | undefined;

export function ChatWidget() {
  const { executeToolCall } = usePortfolioActions();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<MessageItem[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        "Hi! Ask me about Ramanpreet's projects, skills, or experience—or tell me to navigate, open a case study, switch themes, or change the 3D scene.",
    },
  ]);

  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: MessageItem = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      let reply = '';
      let toolCalls: PortfolioToolCall[] = [];

      if (PROXY_URL) {
        try {
          const res = await fetch(PROXY_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              messages: nextMessages
                .filter((m) => m.id !== 'welcome')
                .map((m) => ({ role: m.role, content: m.content })),
            }),
          });
          if (res.ok) {
            const data = (await res.json()) as {
              reply: string;
              toolCalls?: PortfolioToolCall[];
            };
            reply = data.reply;
            toolCalls = data.toolCalls ?? [];
          } else {
            const fallback = runLocalGroundedAssistant(trimmed);
            reply = fallback.reply;
            toolCalls = fallback.toolCalls;
          }
        } catch {
          const fallback = runLocalGroundedAssistant(trimmed);
          reply = fallback.reply;
          toolCalls = fallback.toolCalls;
        }
      } else {
        const local = runLocalGroundedAssistant(trimmed);
        reply = local.reply;
        toolCalls = local.toolCalls;
      }

      const actions = toolCalls.map((call) => executeToolCall(call));

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: reply,
          actions: actions.length > 0 ? actions : undefined,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-40 flex flex-col items-start gap-2 sm:bottom-6 sm:left-6">
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Portfolio AI Assistant"
          className="flex h-[28rem] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
              <span className="text-sm font-bold text-text">Portfolio Assistant</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded-lg p-1 text-muted transition hover:bg-surface-elevated hover:text-text"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-accent text-accent-contrast'
                      : 'border border-border bg-surface-elevated text-text'
                  }`}
                >
                  {msg.content}
                </div>
                {msg.actions && msg.actions.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {msg.actions.map((action, idx) => (
                      <span
                        key={idx}
                        className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent"
                      >
                        {action}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="text-xs text-muted" aria-live="polite">
                Thinking…
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-border bg-surface-elevated px-3 py-2">
            {SUGGESTED_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => void sendMessage(prompt)}
                className="rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] font-medium text-muted transition hover:border-accent hover:text-accent"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-border bg-surface p-2.5"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects or control page…"
              aria-label="Ask portfolio assistant"
              className="flex-1 rounded-xl border border-border bg-surface-elevated px-3 py-2 text-xs text-text placeholder:text-muted focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send message"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-accent-contrast transition hover:bg-accent-hover disabled:opacity-50"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Toggle AI portfolio assistant"
        className="flex h-11 items-center gap-2 rounded-full border border-border bg-surface px-4 text-xs font-semibold text-text shadow-lg transition hover:border-accent hover:text-accent"
      >
        <Bot className="h-4 w-4 text-accent" aria-hidden="true" />
        <span>Ask AI</span>
      </button>
    </div>
  );
}
