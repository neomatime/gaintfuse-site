import type { PageRecord } from "../types";

const legalPage = (slug: string, title: string, headings: string[]): PageRecord => ({
  id: `page-${slug}`,
  route: `/${slug}`,
  label: title,
  category: "Company",
  description: `${title} for the Giantfuse Capital Partners website.`,
  sources: [],
  provisional: true,
  indexable: false,
  hero: { eyebrow: "Legal", heading: title },
  sections: [{ type: "legal", headings }],
});

export const supportPages: PageRecord[] = [
  {
    id: "page-contact",
    route: "/contact",
    label: "Contact",
    category: "Company",
    description: "Get in touch with Giantfuse Capital Partners.",
    keywords: ["enquiry", "email", "address"],
    sources: ["Client screenshot 2026-12-11"],
    provisional: true,
    hero: { eyebrow: "Contact", heading: "Start a conversation.", intro: "Tell us what you would like to discuss.", art: "corridor" },
    sections: [{ type: "contact" }, { type: "office" }],
  },
  {
    id: "page-search",
    route: "/search",
    label: "Search",
    category: "Company",
    description: "Search the Giantfuse Capital Partners website.",
    sources: [],
    provisional: true,
    indexable: false,
    hero: { eyebrow: "Search", heading: "Find what you need." },
    sections: [],
  },
  legalPage("privacy-policy", "Privacy Policy", ["Who we are", "Information we collect", "How information is used", "Sharing and transfers", "Retention and security", "Your rights and how to exercise them", "Contacting the Information Officer"]),
  legalPage("terms-of-use", "Terms of Use", ["About these terms", "Use of this website", "Intellectual property", "Third-party links", "Limitation of liability", "Governing law", "Changes to these terms"]),
  legalPage("investment-disclaimer", "Investment Disclaimer", ["General information only", "No offer or advice", "Investment risk", "Past performance and forecasts", "Eligibility and jurisdiction", "Regulatory information"]),
];
