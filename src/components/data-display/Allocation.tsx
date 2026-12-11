import type { AllocationDataset } from "@/content/datasets/allocation";

const series = {
  strategic: { label: "Strategic", bar: "bg-teal-950" },
  tactical: { label: "Tactical", bar: "bg-accent" },
} as const;

/** Bars are decorative; the table carries the data, so nothing relies on colour alone. */
export function Allocation({ dataset, show }: { dataset: AllocationDataset; show: "strategic" | "tactical" | "both" }) {
  const keys = show === "both" ? (["strategic", "tactical"] as const) : ([show] as const);
  return (
    <figure className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div data-reveal aria-hidden="true" className="space-y-6">
        {dataset.rows.map((row) => (
          <div key={row.asset}>
            <p className="mb-2 text-sm font-medium">{row.asset}</p>
            {keys.map((key) => (
              <div key={key} className="mb-1.5 flex items-center gap-3">
                <div className="h-3 flex-1 bg-divider/50">
                  <div className={`alloc-bar h-full ${series[key].bar}`} style={{ width: `${row[key]}%` }} />
                </div>
                <span className="w-28 text-xs text-muted tabular-nums">
                  <span data-count>{`${row[key]}%`}</span>{keys.length > 1 ? ` ${series[key].label}` : ""}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div>
        <table className="w-full border-collapse text-sm">
          <caption className="mb-3 text-left text-lg font-light">{dataset.title}</caption>
          <thead>
            <tr className="border-b border-ink/40 text-left">
              <th scope="col" className="py-2 font-semibold">Asset class</th>
              {keys.map((key) => (
                <th key={key} scope="col" className="py-2 text-right font-semibold">{series[key].label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dataset.rows.map((row) => (
              <tr key={row.asset} className="border-b border-divider">
                <th scope="row" className="py-3 text-left font-normal">{row.asset}</th>
                {keys.map((key) => (
                  <td key={key} className="py-3 text-right tabular-nums">
                    <span data-count>{`${row[key]}%`}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" className="py-3 text-left font-semibold">Total</th>
              {keys.map((key) => (
                <td key={key} className="py-3 text-right font-semibold tabular-nums">
                  <span data-count>{`${dataset.rows.reduce((sum, row) => sum + row[key], 0)}%`}</span>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
        <figcaption className="mt-2 border-l-2 border-accent pl-4 text-xs text-muted">{dataset.label} Pending publication approval.</figcaption>
      </div>
    </figure>
  );
}
