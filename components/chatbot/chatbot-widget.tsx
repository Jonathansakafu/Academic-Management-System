"use client";

import { useState, useRef, useEffect } from "react";
import type { Locale } from "@/lib/i18n/config";
import { en } from "@/lib/i18n/dictionaries/en";
import { sw } from "@/lib/i18n/dictionaries/sw";
import { findFaqAnswer, suggestedQuestions } from "./faq";

type Message = { from: "bot" | "user"; text: string };

const dictionaries = { en, sw };

export default function ChatbotWidget({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].chatbot;
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { from: "bot", text: t.greeting },
  ]);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, open]);

  function handleAsk(question: string) {
    const q = question.trim();
    if (!q) return;
    const answer = findFaqAnswer(q, locale) ?? t.fallback;
    setMessages((prev) => [
      ...prev,
      { from: "user", text: q },
      { from: "bot", text: answer },
    ]);
    setInput("");
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="flex h-[28rem] w-80 max-w-[90vw] flex-col overflow-hidden rounded-lg border border-ink/10 bg-white shadow-xl">
          <div className="flex items-center justify-between bg-navy px-4 py-3">
            <div>
              <p className="font-display text-sm text-cream">{t.title}</p>
              <p className="font-body text-[11px] text-cream/60">
                {t.subtitle}
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="text-cream/70 hover:text-cream"
            >
              ✕
            </button>
          </div>

          <div
            ref={listRef}
            className="flex-1 space-y-3 overflow-y-auto px-4 py-3"
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-lg px-3 py-2 font-body text-xs leading-relaxed ${
                  m.from === "bot"
                    ? "bg-cream text-ink"
                    : "ml-auto bg-navy text-cream"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="border-t border-ink/10 px-3 py-2">
            <p className="mb-1.5 font-body text-[11px] text-ink/40">
              {t.suggestionsLabel}
            </p>
            <div className="mb-2 flex flex-wrap gap-1.5">
              {suggestedQuestions[locale].map((s) => (
                <button
                  key={s}
                  onClick={() => handleAsk(s)}
                  className="rounded-full border border-ink/10 px-2.5 py-1 font-body text-[11px] text-ink/60 hover:border-gold hover:text-navy"
                >
                  {s}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAsk(input);
              }}
              className="flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.inputPlaceholder}
                className="min-w-0 flex-1 rounded-md border border-ink/15 px-3 py-2 font-body text-xs text-ink placeholder:text-ink/30 focus-visible:border-gold"
              />
              <button
                type="submit"
                className="rounded-md bg-navy px-3 py-2 font-body text-xs font-medium text-cream hover:bg-navy-light"
              >
                {t.send}
              </button>
            </form>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={t.launcherLabel}
        title={t.launcherLabel}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-cream shadow-lg transition hover:bg-navy-light"
      >
        {open ? (
          <span className="text-lg">✕</span>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8-1.06 0-2.077-.163-3.02-.463L3 21l1.54-4.114C3.564 15.6 3 13.86 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8Z"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
