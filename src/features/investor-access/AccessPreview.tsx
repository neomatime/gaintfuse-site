"use client";

import { ArrowRight, Lock } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { accessChoices } from "@/content/navigation";

const tabs = [
  { id: "login", label: "Log in", button: "Log in", fields: ["Email address", "Password"] },
  { id: "register", label: "Register", button: "Register", fields: ["Name", "Email address", "Organisation (optional)"] },
] as const;

/**
 * Design preview of the sign-in and registration card. Nothing can be typed or sent: every field is
 * disabled, none is a password input, and the buttons do nothing. The tabs are the only live control.
 */
export function AccessPreview() {
  const type = useSearchParams().get("type");
  const chosen = accessChoices.find((c) => c.id === type);
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("login");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = tabs.find((t) => t.id === active) ?? tabs[0];

  function onKey(event: React.KeyboardEvent, index: number) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + tabs.length) % tabs.length;
    setActive(tabs[next].id);
    refs.current[next]?.focus();
  }

  return (
    <div className="min-w-0 p-7 sm:p-9">
      <div role="tablist" aria-label="Investor access" className="-mx-1 grid grid-cols-2 border-b border-divider">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="tab"
            id={`access-tab-${t.id}`}
            aria-selected={active === t.id}
            aria-controls="access-panel"
            tabIndex={active === t.id ? 0 : -1}
            onClick={() => setActive(t.id)}
            onKeyDown={(event) => onKey(event, i)}
            className={`-mb-px min-h-12 cursor-pointer border-b-2 text-sm font-semibold tracking-[0.04em] transition-colors ${active === t.id ? "border-accent text-ink" : "border-transparent text-muted hover:text-ink"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="access-panel" aria-labelledby={`access-tab-${tab.id}`}>
        {chosen && (
          <p className="mt-5 border-l-2 border-ember bg-paper px-4 py-2.5 text-sm">
            You chose <strong className="font-semibold">{chosen.label}</strong>.
          </p>
        )}
        <fieldset disabled className="min-w-0">
          <legend className="sr-only">{tab.label}</legend>
          <div className="mt-4 space-y-3">
            {tab.fields.map((label, i) => (
              <div key={`${tab.id}-${label}`} className="field">
                <input id={`access-${tab.id}-${i}`} type="text" disabled placeholder=" " autoComplete="off" />
                <label htmlFor={`access-${tab.id}-${i}`}>{label}</label>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex max-w-[18rem] items-start gap-2 text-xs text-muted">
              <Lock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
              <span>
                <strong className="text-ink">Design preview, not functional.</strong> No details can be entered.
              </span>
            </p>
            <button type="button" disabled className="button button-dark shrink-0 cursor-not-allowed opacity-50">
              {tab.button} <ArrowRight aria-hidden="true" className="size-4" />
            </button>
          </div>
        </fieldset>
      </div>
    </div>
  );
}
