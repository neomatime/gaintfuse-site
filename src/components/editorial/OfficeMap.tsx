import { officeMap } from "@/content/office-map";

const layers = [
  ["service", "stroke-white/10", 1.5],
  ["minor", "stroke-white/25", 3],
  ["major", "stroke-accent-light/55", 6],
  ["home", "stroke-ember", 7],
] as const;

/**
 * The office streets in the site's own colours. It is a drawing served by this website: nothing is
 * requested from a map provider. The office sits at the centre, so the marker stays on it however
 * the picture is cropped. Streets draw themselves in when scrolled to (PageMotion sets data-open).
 */
export function OfficeMap({ address, directions }: { address: string; directions: string }) {
  const { width, height, labels } = officeMap;
  return (
    <div data-draw className="office-map relative isolate min-h-96 overflow-clip bg-teal-900 text-white">
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Street map showing ${address}`} className="absolute inset-0 h-full w-full">
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {layers.map(([key, stroke, size]) => (
            <path key={key} d={officeMap[key]} pathLength={1} strokeWidth={size} className={`office-map-road ${stroke}`} />
          ))}
        </g>
        <g className="office-map-late fill-white/70 text-[11px] font-semibold tracking-[0.18em] uppercase">
          {labels.map((label) => (
            <text key={label.text} transform={`translate(${label.x} ${label.y}) rotate(${label.angle})`} textAnchor="middle" dy={-8} className="[paint-order:stroke] stroke-teal-900 stroke-[4px]">
              {label.text}
            </text>
          ))}
        </g>
      </svg>

      <div className="office-map-late pointer-events-none absolute top-1/2 left-1/2 -translate-1/2">
        <span aria-hidden="true" className="office-map-pulse absolute inset-0 rounded-full border-2 border-ember" />
        <span className="relative grid size-14 place-items-center rounded-full border-2 border-ember bg-teal-975 shadow-[0_14px_34px_-8px_rgb(0_0_0/0.7)]">
          <span aria-hidden="true" className="h-6 w-8 bg-white mask-[url(/brand/logo-icon-mask.webp)] mask-contain mask-center mask-no-repeat" />
        </span>
      </div>
      <a href={directions} target="_blank" rel="noopener noreferrer" className="absolute top-5 left-5 border border-white/25 bg-teal-975/90 px-5 py-3 text-xs font-semibold tracking-[0.12em] uppercase backdrop-blur transition-colors hover:border-ember hover:bg-ember hover:text-teal-975">
        155 West Street · Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
      </a>
      <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="absolute bottom-2 left-3 text-[0.6875rem] text-white/60 transition-colors hover:text-white">
        © OpenStreetMap contributors
      </a>
    </div>
  );
}
