export type ArtKey =
  | "peaks"
  | "ridge"
  | "clouds"
  | "layers"
  | "dawn"
  | "summit"
  | "valleys"
  | "cliffs"
  | "highlands"
  | "horizon"
  | "mine"
  | "quarry"
  | "stone"
  | "overlook"
  | "glass"
  | "arc"
  | "curves"
  | "concrete"
  | "sail"
  | "city"
  | "markets"
  | "logistics"
  | "alpine"
  | "ore"
  | "energy";

export type IconKey = "layers" | "bars" | "shield" | "globe" | "target" | "handshake" | "sliders" | "arrows" | "trend" | "pie" | "users" | "eye" | "flag" | "chat" | "search" | "leaf";

export type Category = "About" | "Investment Approach" | "Strategies" | "Insights" | "Responsibility" | "Company";

export type Link = { label: string; href: string };
export type Item = { title: string; text: string; icon?: IconKey; art?: ArtKey; href?: string };

export type Section =
  | { type: "split"; eyebrow?: string; heading: string; body: string[]; link?: Link }
  | { type: "band"; eyebrow?: string; heading?: string; art?: ArtKey; items: Item[] }
  | { type: "grid"; heading?: string; variant?: "centred"; items: Item[] }
  | { type: "stats"; items: Item[] }
  | { type: "profile"; eyebrow: string; heading: string; body: string[]; facts: Item[] }
  | { type: "pillars"; eyebrow?: string; heading: string; intro?: string; tone?: "dark" | "paper"; numbered?: boolean; items: Item[] }
  | { type: "donut"; datasetId: string; benefits: string[] }
  | { type: "pyramid"; items: Item[] }
  | { type: "cards"; eyebrow?: string; heading?: string; intro?: string; link?: Link; columns?: 2; dark?: boolean; items: Item[] }
  | { type: "media"; art: ArtKey; heading: string; body?: string[]; checks?: string[]; link?: Link }
  | { type: "columns"; heading: string; body: string[]; asideHeading: string; checks: string[]; art?: ArtKey }
  | { type: "steps"; heading?: string; variant?: "circles"; items: Item[] }
  | { type: "allocation"; datasetId: string; show: "strategic" | "tactical" | "both" }
  | { type: "feature"; panels: { eyebrow: string; heading: string; body?: string; link: Link; art?: ArtKey }[] }
  | { type: "notice"; label: string; body: string[] }
  | { type: "cta"; heading: string; link: Link; tone?: "light" }
  | { type: "articles"; category?: ArticleCategory }
  | { type: "legal"; headings: string[] }
  | { type: "contact" }
  | { type: "office" }
  | { type: "performance"; datasetId: string }
  | { type: "access"; mode: "sign-in" | "recovery" };

export type PageRecord = {
  id: string;
  route: string;
  /** Short label used in navigation, breadcrumbs and search. */
  label: string;
  category: Category;
  description: string;
  keywords?: string[];
  /** Private provenance. Never rendered. */
  sources: string[];
  /** Layouts without an approved design board (Batches 5–8). */
  provisional?: boolean;
  /** false keeps the route out of search, sitemap and indexing even when approved. */
  indexable?: boolean;
  /** `highlight` is a second heading line in the accent colour. */
  hero: { eyebrow?: string; heading: string; highlight?: string; intro?: string; art?: ArtKey; link?: Link; secondary?: Link; rail?: Link[] };
  sections: Section[];
};

export type ArticleCategory = "investment-thinking" | "esg-sustainability";

export type ArticleRecord = {
  id: string;
  slug: string;
  category: ArticleCategory;
  title: string;
  excerpt: string;
  art: ArtKey;
  sources: string[];
  /** Left unset until the client verifies them. Never invented. */
  publishedAt?: string;
  author?: string;
  body: { heading: string; paragraphs: string[] }[];
};

export type Approval = {
  recordId: string;
  hash: string;
  author: string;
  reviewer: string;
  approvedAt: string;
  expiresAt?: string;
  revokedAt?: string;
};
