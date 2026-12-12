"use client";

import { ArrowUpRight, MessageCircle, Send, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "@/components/ui/SiteLink";
import { greeting, reply, topics } from "@/features/assistant/answers";
import type { AssistantContext, Reply } from "@/features/assistant/answers";

type Message = { id: number; from: "guide" | "visitor"; text: string; links?: Reply["links"] };

/**
 * A guided assistant on every page. It answers from the website's own content inside the browser:
 * nothing typed here is sent or stored, so it needs no service behind it. It is not advice.
 * The window is deliberately app-like (rounded, animated) so it reads as a chat, not as page content.
 */
export function ChatAssistant({ context }: { context: AssistantContext }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: "guide", text: greeting }]);
  const [draft, setDraft] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const next = useRef(1);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const show = () => {
    setMounted(true);
    setOpen(true);
    later(() => input.current?.focus(), 450);
  };

  const hide = () => {
    setOpen(false);
    later(() => setMounted(false), 260);
    launcher.current?.focus();
  };

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      later(() => setMounted(false), 260);
      launcher.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const ask = (text: string) => {
    const clean = text.trim().slice(0, 200);
    if (!clean || typing) return;
    const answer = reply(clean, context);
    setMessages((m) => [...m, { id: next.current++, from: "visitor", text: clean }]);
    setTyping(true);
    later(() => {
      setTyping(false);
      setMessages((m) => [...m, { id: next.current++, from: "guide", text: answer.text, links: answer.links }]);
    }, 750);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(draft);
    setDraft("");
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-4 sm:right-6 sm:bottom-6">
      {mounted && (
        <section
          role="dialog"
          aria-label="Giantfuse assistant"
          data-closing={!open}
          className="gf-window on-dark relative flex h-[min(34rem,calc(100dvh-8rem))] w-[min(23.5rem,calc(100vw-2rem))] flex-col overflow-hidden text-white"
        >
          <header className="gf-head flex items-center gap-3 px-5 py-4">
            <span className="gf-avatar">
              <Image src="/brand/logo-icon-favicon.png" alt="" width={24} height={24} className="size-6" />
              <span className="gf-online" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">Giantfuse assistant</p>
              <p className="text-xs text-white/75">Online · answers from this website</p>
            </div>
            <button type="button" onClick={hide} aria-label="Close the assistant" className="grid size-9 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white">
              <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
            </button>
          </header>

          <div ref={log} role="log" aria-live="polite" aria-label="Conversation" className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-5 text-sm">
            {messages.map((m) => (
              <div key={m.id} className={`gf-msg ${m.from === "visitor" ? "self-end" : "self-start"}`}>
                <p className={`${m.from === "visitor" ? "gf-bubble-me" : "gf-bubble-guide"} leading-relaxed`}>{m.text}</p>
                {m.links && m.links.length > 0 && (
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {m.links.map((l) => (
                      <li key={l.href}>
                        {l.external ? (
                          <a href={l.href} target="_blank" rel="noopener noreferrer" className="gf-pill">
                            {l.label}
                            <ArrowUpRight aria-hidden="true" className="size-3.5" />
                          </a>
                        ) : (
                          <Link href={l.href} onClick={hide} className="gf-pill">
                            {l.label}
                            <ArrowUpRight aria-hidden="true" className="size-3.5" />
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            {typing && (
              <div className="gf-msg self-start" aria-label="The assistant is typing" role="status">
                <span className="gf-typing"><i /><i /><i /></span>
              </div>
            )}
            {messages.length === 1 && (
              <ul className="mt-1 flex flex-wrap gap-2" aria-label="Suggested questions">
                {topics(context).map((t) => (
                  <li key={t.id} className="contents">
                    <button type="button" onClick={() => ask(t.question)} className="gf-chip text-left">
                      {t.question}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <form onSubmit={submit} className="gf-input-wrap">
            <label htmlFor="guide-input" className="sr-only">Ask a question</label>
            <input
              id="guide-input"
              ref={input}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={200}
              autoComplete="off"
              placeholder="Ask about Giantfuse…"
              className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/55 focus:outline-none"
            />
            <button type="submit" aria-label="Send" className="gf-send">
              <Send aria-hidden="true" className="size-4" strokeWidth={2} />
            </button>
          </form>
        </section>
      )}

      <button
        ref={launcher}
        type="button"
        onClick={() => (open ? hide() : show())}
        aria-expanded={open}
        aria-label={open ? "Close the Giantfuse assistant" : "Open the Giantfuse assistant"}
        className="gf-launch"
      >
        <MessageCircle aria-hidden="true" className="gf-ico gf-ico-open size-6" strokeWidth={1.6} />
        <X aria-hidden="true" className="gf-ico gf-ico-close size-6" strokeWidth={1.75} />
      </button>
    </div>
  );
}
