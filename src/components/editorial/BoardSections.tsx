import { Check } from "lucide-react";
import type { AllocationDataset } from "@/content/datasets/allocation";
import type { Item } from "@/content/types";

/** Row of short statements, divided by hairlines. */
export function Stats({ items }: { items: Item[] }) {
  return (
    <div className="border-b border-divider">
      <h2 className="sr-only">At a glance</h2>
      <ul data-stagger className="site-container grid gap-y-6 py-9 sm:grid-cols-3">
        {items.map((item) => (
          <li key={item.title} className="sm:border-l sm:border-divider sm:px-10 sm:first:border-l-0 sm:first:pl-0">
            <p className="text-2xl font-light lg:text-[2rem]">{item.title}</p>
            <p className="mt-1 text-xs tracking-[0.16em] text-muted uppercase">{item.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

const shades = ["#05272d", "#3d7a82", "#e3994f", "#c3d4d5"];

/** Allocation ring with its legend and the key benefits beside it. The legend carries the data. */
export function Donut({ dataset, benefits }: { dataset: AllocationDataset; benefits: string[] }) {
  return (
    <div className="site-container section-pad grid items-center gap-10 md:grid-cols-2 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
      <div data-reveal className="relative mx-auto size-64 lg:size-72">
        <svg viewBox="0 0 200 200" aria-hidden="true" className="size-full -rotate-90">
          {dataset.rows.map((row, i) => (
            <circle
              key={row.asset}
              cx="100"
              cy="100"
              r="78"
              fill="none"
              stroke={shades[i % shades.length]}
              strokeWidth="34"
              pathLength="100"
              strokeDasharray={`${row.strategic - 0.5} ${100 - row.strategic + 0.5}`}
              strokeDashoffset={-dataset.rows.slice(0, i).reduce((sum, r) => sum + r.strategic, 0)}
            />
          ))}
        </svg>
        <p className="absolute inset-0 grid place-content-center text-center text-xs font-semibold tracking-[0.08em] uppercase">
          Strategic
          <br />
          allocation
          <span className="font-normal text-muted">(illustrative)</span>
        </p>
      </div>

      <figure data-reveal>
        <h2 className="sr-only">Strategic allocation example</h2>
        <ul>
          {dataset.rows.map((row, i) => (
            <li key={row.asset} className="flex items-center gap-4 border-b border-divider py-3.5">
              <span aria-hidden="true" className="size-3.5 shrink-0" style={{ background: shades[i % shades.length] }} />
              <span className="flex-1 text-sm">{row.asset}</span>
              <span data-count className="font-semibold tabular-nums">{`${row.strategic}%`}</span>
            </li>
          ))}
        </ul>
        <figcaption className="mt-3 text-xs text-muted">{dataset.label} Pending publication approval.</figcaption>
      </figure>

      <div data-reveal className="md:col-span-2 lg:col-span-1 lg:border-l lg:border-divider lg:pl-12">
        <h2 className="text-sm font-semibold tracking-[0.12em] uppercase">Key benefits</h2>
        <ul className="mt-5 space-y-4">
          {benefits.map((benefit) => (
            <li key={benefit} className="flex gap-3 text-sm">
              <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-ember-deep" />
              {benefit}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// Isometric square pyramid: apex and the four base corners, then horizontal slices between them.
const apex = [200, 12];
const corners = { left: [30, 292], front: [200, 372], right: [370, 292], back: [200, 222] };
const at = (corner: keyof typeof corners, t: number) => corners[corner].map((v, i) => apex[i] + (v - apex[i]) * t).join(",");
const tiers = [
  { from: 0, to: 0.36, left: "#b9c6c8", right: "#8fa2a6", top: "" },
  { from: 0.42, to: 0.68, left: "#2f727a", right: "#17525b", top: "#5b949a" },
  { from: 0.74, to: 1, left: "#0f4a53", right: "#05272d", top: "#2c6b73" },
];

/** Three stacked tiers with the four stages listed against a timeline. */
export function Pyramid({ items }: { items: Item[] }) {
  return (
    <div className="site-container section-pad grid items-center gap-10 md:grid-cols-2 md:gap-16">
      <svg data-reveal viewBox="0 0 400 390" aria-hidden="true" className="mx-auto w-full max-w-[26rem] md:mx-0 md:justify-self-start drop-shadow-[0_28px_24px_rgb(5_39_45_/_0.18)]">
        {[...tiers].reverse().map((tier) => (
          <g key={tier.from}>
            {tier.top && <polygon fill={tier.top} points={`${at("left", tier.from)} ${at("back", tier.from)} ${at("right", tier.from)} ${at("front", tier.from)}`} />}
            <polygon fill={tier.left} points={`${at("left", tier.from)} ${at("front", tier.from)} ${at("front", tier.to)} ${at("left", tier.to)}`} />
            <polygon fill={tier.right} points={`${at("front", tier.from)} ${at("right", tier.from)} ${at("right", tier.to)} ${at("front", tier.to)}`} />
          </g>
        ))}
      </svg>
      <div>
        <h2 className="sr-only">From conviction to portfolio outcome</h2>
        <ol data-stagger className="ml-1 border-l border-ink/50">
          {items.map((item) => (
            <li key={item.title} className="relative py-5 pl-9">
              <span aria-hidden="true" className="absolute top-7 -left-[5px] size-2.5 rounded-full bg-ember" />
              <h3 className="text-sm font-semibold tracking-[0.1em] uppercase">{item.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
