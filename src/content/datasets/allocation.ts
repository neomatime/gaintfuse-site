export type AllocationDataset = {
  id: string;
  title: string;
  /** Private provenance. Never rendered. */
  source: string;
  label: string;
  rows: { asset: string; strategic: number; tactical: number }[];
};

/** C25 p7. Historical source example; as-of date not stated; not a current allocation (CG-02). */
export const allocationDatasets: AllocationDataset[] = [
  {
    id: "dataset-allocation-c25",
    title: "Multi-Strategy allocation example",
    source: "C25 p7",
    label: "Historical source example. As-of date not stated. Not a current portfolio allocation.",
    rows: [
      { asset: "Long/Short Equity", strategic: 40, tactical: 34 },
      { asset: "Fixed Income", strategic: 30, tactical: 44 },
      { asset: "Commodities", strategic: 30, tactical: 22 },
    ],
  },
];
