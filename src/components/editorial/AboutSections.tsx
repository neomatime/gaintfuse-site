import { Icon } from "@/components/ui/Icon";
import type { Item } from "@/content/types";

/** The firm in words, with its facts set as oversized figures on a dark panel. */
export function Profile({ eyebrow, heading, body, facts }: { eyebrow: string; heading: string; body: string[]; facts: Item[] }) {
  return (
    <div className="site-container section-pad grid items-start gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-20">
      <div data-reveal>
        <p className="eyebrow mb-5">{eyebrow}</p>
        <h2 className="display">{heading}</h2>
        <div className="mt-8 max-w-[38rem] space-y-5 border-l border-divider pl-6">
          {body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
      <ul data-stagger className="profile-panel on-dark relative isolate grid grid-cols-2 gap-x-8 gap-y-10 overflow-clip rounded-sm bg-teal-950 p-8 text-white sm:p-10">
        {facts.map((fact) => (
          <li key={fact.title} className="group">
            <p className="text-3xl leading-none font-extralight tracking-tight sm:text-4xl">{fact.title}</p>
            <p className="mt-3 text-xs tracking-[0.14em] text-white/70 uppercase">{fact.text}</p>
            <span aria-hidden="true" className="mt-5 block h-px bg-white/20">
              <span className="block h-px w-10 bg-accent-light transition-all duration-700 ease-(--ease-entrance) group-hover:w-full" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const columns: Record<number, string> = { 3: "md:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4", 5: "sm:grid-cols-2 lg:grid-cols-5" };

/** A heading with a row of ruled columns: icons, or large numerals when the points are steps. */
export function Pillars({
  eyebrow,
  heading,
  intro,
  tone,
  numbered,
  items,
}: {
  eyebrow?: string;
  heading: string;
  intro?: string;
  tone?: "dark" | "paper";
  numbered?: boolean;
  items: Item[];
}) {
  const dark = tone === "dark";
  return (
    <div className={dark ? "on-dark pillars-dark relative isolate overflow-clip bg-teal-950 text-white" : tone === "paper" ? "border-t border-divider" : "border-t border-divider bg-white"}>
      <div className="site-container section-pad">
        <div data-reveal className={`grid gap-5 ${intro ? "lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-20" : ""}`}>
          <div>
            {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
            <h2 className="display">{heading}</h2>
          </div>
          {intro && <p className={`border-l pl-5 text-sm ${dark ? "border-white/25 text-white/80" : "border-divider text-muted"}`}>{intro}</p>}
        </div>

        <ul data-stagger className={`mt-12 grid gap-x-8 gap-y-10 ${columns[items.length] ?? "md:grid-cols-3"}`}>
          {items.map((item, i) => (
            <li key={item.title} className="group">
              <span aria-hidden="true" className={`metric-line block h-px ${dark ? "bg-white/20" : "bg-divider"}`}>
                <span className={`block h-px w-16 transition-all duration-700 ease-(--ease-entrance) group-hover:w-full ${dark ? "bg-accent-light" : "bg-accent"}`} />
              </span>
              {numbered ? (
                <p aria-hidden="true" className="mt-6 text-5xl leading-none font-extralight tracking-tight text-accent tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </p>
              ) : (
                item.icon && <Icon name={item.icon} className={`mt-6 size-9 ${dark ? "text-accent-light" : "text-accent"}`} />
              )}
              <h3 className={`mt-5 leading-snug ${dark ? "text-2xl font-light" : "text-lg font-medium"}`}>{item.title}</h3>
              <p className={`mt-3 max-w-[22rem] text-sm ${dark ? "text-white/80" : "text-muted"}`}>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
