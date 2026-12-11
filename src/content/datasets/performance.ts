import type { IconKey } from "../types";

export type PerformanceDataset = {
  id: string;
  heading: string;
  highlight: string;
  /** Private provenance. Never rendered. */
  source: string;
  metrics: { value: string; label: string; icon: IconKey }[];
  disclaimer: string;
};

/**
 * Supplied by the client as a screenshot on 11 December 2026. NOT verified: no period, basis,
 * currency, fee treatment or auditor is stated, and an annualised return above the average
 * return for the same three years is not arithmetically possible (CG-04). Do not approve
 * until the client's compliance function has confirmed each figure.
 */
export const performanceDatasets: PerformanceDataset[] = [
  {
    id: "dataset-performance-client",
    heading: "A track record of",
    highlight: "performance",
    source: "Client screenshot, 11 December 2026",
    metrics: [
      { value: "26.9%", label: "3-Year Average NAV Return", icon: "bars" },
      { value: "50.1%", label: "3-Year Annualised NAV Return", icon: "trend" },
      { value: "10.1%", label: "Average Dividend Yield", icon: "pie" },
      { value: "Disciplined", label: "Risk Management Framework", icon: "shield" },
      { value: "Institutional Grade", label: "Governance & Transparency", icon: "users" },
    ],
    disclaimer: "Performance metrics are based on composite returns across strategies. Past performance is not indicative of future results.",
  },
];
