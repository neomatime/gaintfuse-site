import { Icon } from "@/components/ui/Icon";
import { siteConfig } from "@/config/site";
import type { PerformanceDataset } from "@/content/datasets/performance";

const percentage = /^(\d+(?:\.\d+)?)%$/;

/** Figures are set as oversized editorial numerals; the qualitative points sit beneath them. */
export function Performance({ dataset }: { dataset: PerformanceDataset }) {
  const figures = dataset.metrics.filter((m) => percentage.test(m.value));
  const qualities = dataset.metrics.filter((m) => !percentage.test(m.value));
  return (
    <div className="performance border-t border-divider">
      <div className="site-container section-pad">
        <div data-reveal className="grid gap-5 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-20">
          <div>
            <p className="eyebrow">By the numbers</p>
            <h2 className="display mt-5">
              {dataset.heading} <span className="text-ember-deep">{dataset.highlight}</span>
            </h2>
          </div>
          <p className="border-l border-divider pl-5 text-xs text-muted">
            {dataset.disclaimer}
            {!siteConfig.production && <span className="mt-1 block font-semibold text-ink">Draft: figures supplied for review and not yet verified.</span>}
          </p>
        </div>

        <ul data-stagger className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
          {figures.map((metric) => (
            <li key={metric.label} className="metric group">
              <span aria-hidden="true" className="metric-line block h-px bg-divider">
                <span className="block h-0.5 w-16 bg-ember transition-all duration-700 ease-(--ease-entrance) group-hover:w-full" />
              </span>
              <p className="metric-figure mt-6">
                <span data-count>{percentage.exec(metric.value)?.[1]}</span>
                <span className="metric-unit">%</span>
              </p>
              <p className="mt-4 flex items-center gap-3 text-xs font-semibold tracking-[0.1em] text-muted uppercase">
                <Icon name={metric.icon} className="size-4 shrink-0 text-ember-deep" />
                {metric.label}
              </p>
            </li>
          ))}
        </ul>

        <ul data-stagger className="mt-12 grid gap-3 md:grid-cols-2">
          {qualities.map((metric) => (
            <li key={metric.label} className="quality on-dark group flex items-center gap-6 rounded-sm bg-teal-950 px-7 py-7 text-white">
              <Icon name={metric.icon} className="size-9 shrink-0 text-ember transition-transform duration-700 ease-(--ease-entrance) group-hover:scale-110" />
              <span className="border-l border-white/25 pl-6">
                <span className="block text-2xl leading-tight font-light">{metric.value}</span>
                <span className="mt-1 block text-xs tracking-[0.1em] text-white/70 uppercase">{metric.label}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
