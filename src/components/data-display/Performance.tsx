import { Icon } from "@/components/ui/Icon";
import { siteConfig } from "@/config/site";
import type { PerformanceDataset } from "@/content/datasets/performance";

const percentage = /^(\d+(?:\.\d+)?)%$/;

/** A deep teal band: three oversized figures in columns with hairline dividers, the qualitative points beneath. */
export function Performance({ dataset }: { dataset: PerformanceDataset }) {
  const figures = dataset.metrics.filter((m) => percentage.test(m.value));
  const qualities = dataset.metrics.filter((m) => !percentage.test(m.value));
  return (
    <div className="performance on-dark text-white">
      <div className="site-container section-pad">
        <div data-reveal className="grid gap-5 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-20">
          <div>
            <p className="eyebrow">By the numbers</p>
            <h2 className="display mt-5">
              {dataset.heading} <span className="text-accent-light">{dataset.highlight}</span>
            </h2>
          </div>
          <p className="border-l border-white/25 pl-5 text-xs text-white/70">
            {dataset.disclaimer}
            {!siteConfig.production && <span className="mt-1 block font-semibold text-white">Draft: figures supplied for review and not yet verified.</span>}
          </p>
        </div>

        <ul data-stagger className="mt-14 grid border-t border-white/20 md:grid-cols-3">
          {figures.map((metric) => (
            <li key={metric.label} className="metric group border-white/20 py-9 md:border-l md:px-10 md:first:border-l-0 md:first:pl-0 md:last:pr-0">
              <p className="metric-figure">
                <span data-count>{percentage.exec(metric.value)?.[1]}</span>
                <span className="metric-unit">%</span>
              </p>
              <span aria-hidden="true" className="metric-line mt-6 block h-px bg-white/20">
                <span className="block h-px w-12 bg-accent-light transition-all duration-700 ease-(--ease-cinematic) group-hover:w-full" />
              </span>
              <p className="mt-5 flex items-center gap-3 text-xs font-semibold tracking-[0.1em] text-white/75 uppercase">
                <Icon name={metric.icon} className="size-4 shrink-0 text-accent-light" />
                {metric.label}
              </p>
            </li>
          ))}
        </ul>

        <ul data-stagger className="grid gap-y-6 border-t border-white/20 pt-9 md:grid-cols-2 md:gap-x-10">
          {qualities.map((metric) => (
            <li key={metric.label} className="group flex items-center gap-6">
              <Icon name={metric.icon} className="size-9 shrink-0 text-accent-light transition-transform duration-700 ease-(--ease-cinematic) group-hover:scale-110" />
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
