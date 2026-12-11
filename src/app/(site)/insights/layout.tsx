import type { ReactNode } from "react";

/** Insights stays completely still: no scroll-driven pictures, reveals or counting. */
export default function InsightsLayout({ children }: { children: ReactNode }) {
  return <div data-steady>{children}</div>;
}
