"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";

type Option = { value: string; label: string };
type Props = {
  id: string;
  label: string;
  options: Option[];
  name?: string;
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  required?: boolean;
  invalid?: boolean;
  describedBy?: string;
  /** "line" matches the underlined floating-label fields. */
  variant?: "box" | "line";
};

const subscribe = () => () => {};
const box = "mt-2 flex min-h-12 w-full items-center justify-between gap-6 rounded-sm border bg-white px-4 text-left text-base font-normal";

/**
 * Select-only combobox (WAI-ARIA APG) drawn in the site's own style. Before hydration, or
 * without JavaScript, a native select is rendered so forms keep working.
 */
export function Select({ id, label, options, name, defaultValue = "", value, onChange, required, invalid, describedBy, variant = "box" }: Props) {
  const line = variant === "line";
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const [internal, setInternal] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const listId = useId();

  const current = value ?? internal;
  const selected = Math.max(0, options.findIndex((o) => o.value === current));

  const show = () => {
    setActive(selected);
    setOpen(true);
  };
  const choose = (index: number) => {
    setInternal(options[index].value);
    onChange?.(options[index].value);
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => !root.current?.contains(event.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  function onKeyDown(event: KeyboardEvent) {
    const move = (index: number) => {
      event.preventDefault();
      if (!open) setOpen(true);
      setActive(Math.min(options.length - 1, Math.max(0, index)));
    };
    const from = open ? active : selected;
    if (event.key === "ArrowDown") move(open ? from + 1 : from);
    else if (event.key === "ArrowUp") move(open ? from - 1 : from);
    else if (event.key === "Home") move(0);
    else if (event.key === "End") move(options.length - 1);
    else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (open) choose(active);
      else show();
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === "Tab" && open) choose(active);
    else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey) {
      const letter = event.key.toLowerCase();
      const next = options.findIndex((o, i) => i > from && o.label.toLowerCase().startsWith(letter));
      const found = next >= 0 ? next : options.findIndex((o) => o.label.toLowerCase().startsWith(letter));
      if (found >= 0) move(found);
    }
  }

  const labelClass = line ? "block pt-1 text-[0.6875rem] font-semibold tracking-[0.06em] text-muted uppercase" : "text-sm font-semibold";
  const lineBox = "flex h-9 w-full items-center justify-between gap-4 border-b text-left text-base";

  if (!hydrated) {
    return (
      <div>
        <label htmlFor={id} className={labelClass}>{label}</label>
        <select id={id} name={name} defaultValue={current} required={required} className={line ? `${lineBox} border-muted bg-transparent` : `${box} border-muted`}>
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div ref={root} className="relative">
      <span id={`${id}-label`} className={labelClass} onClick={() => document.getElementById(id)?.focus()}>{label}</span>
      {name && <input type="hidden" name={name} value={current} />}
      <button
        type="button"
        id={id}
        role="combobox"
        aria-labelledby={`${id}-label`}
        aria-expanded={open}
        aria-controls={listId}
        aria-haspopup="listbox"
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        aria-required={required}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        className={`${line ? lineBox : box} cursor-pointer transition-colors hover:border-accent ${invalid ? "border-b-2 border-error" : open ? "border-accent" : "border-muted"} ${line && !current ? "text-muted" : ""}`}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
      >
        <span className="truncate">{options[selected]?.label}</span>
        <ChevronDown aria-hidden="true" className={`size-4 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} strokeWidth={1.5} />
      </button>
      <ul id={listId} role="listbox" aria-labelledby={`${id}-label`} hidden={!open} className="select-panel on-dark absolute inset-x-0 top-full z-20 mt-1 max-h-72 min-w-56 overflow-y-auto rounded-sm bg-teal-950 py-1.5 font-normal text-white">
        {options.map((o, i) => (
          <li
            key={o.value}
            id={`${listId}-${i}`}
            role="option"
            aria-selected={i === selected}
            className={`flex min-h-11 cursor-pointer items-center justify-between gap-4 border-l-2 px-4 text-sm ${i === active ? "border-accent-light bg-teal-900 text-accent-light" : "border-transparent"}`}
            onPointerEnter={() => setActive(i)}
            onPointerDown={(event) => event.preventDefault()}
            onClick={() => choose(i)}
          >
            {o.label}
            {i === selected && <Check aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.5} />}
          </li>
        ))}
      </ul>
    </div>
  );
}
