/** Pure, bounded keyword search over a pre-filtered public index (spec 09 §3). */
export const MAX_QUERY = 120;
export const MAX_RESULTS = 20;

export type SearchEntry = {
  route: string;
  title: string;
  summary: string;
  category: string;
  keywords: string;
  body: string;
};

export function normaliseQuery(input: unknown): string {
  if (typeof input !== "string") return "";
  return input
    .slice(0, MAX_QUERY)
    .normalize("NFKC")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function search(index: SearchEntry[], input: unknown, category?: string): SearchEntry[] {
  const terms = normaliseQuery(input).toLocaleLowerCase("en").split(" ").filter(Boolean);
  if (terms.length === 0) return [];

  return index
    .filter((e) => !category || e.category === category)
    .map((entry) => {
      const title = entry.title.toLocaleLowerCase("en");
      const meta = `${entry.summary} ${entry.keywords}`.toLocaleLowerCase("en");
      const body = entry.body.toLocaleLowerCase("en");
      let score = 0;
      for (const term of terms) {
        // Literal matching only: user input never becomes a regular expression.
        const hit = (title.includes(term) ? 8 : 0) + (meta.includes(term) ? 3 : 0) + (body.includes(term) ? 1 : 0);
        if (hit === 0) return { entry, score: 0 };
        score += hit;
      }
      return { entry, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.entry.route.localeCompare(b.entry.route))
    .slice(0, MAX_RESULTS)
    .map((r) => r.entry);
}
