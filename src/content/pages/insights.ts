import type { PageRecord } from "../types";

const eyebrow = "Insights";

export const insightPages: PageRecord[] = [
  {
    id: "page-insights",
    route: "/insights",
    label: "Insights Overview",
    category: "Insights",
    description: "Investment thinking and ESG and sustainability research from Giantfuse.",
    keywords: ["research", "articles"],
    sources: ["C25 pp4–12", "N25 pp6–19"],
    provisional: true,
    hero: { eyebrow, heading: "Perspectives that matter.", intro: "Our thinking on investment, sustainability and long-term themes.", art: "corridor" },
    sections: [
      {
        type: "cards",
        items: [
          { title: "Investment Thinking", text: "Diversification, allocation and philosophy.", art: "documents", href: "/insights/investment-thinking" },
          { title: "ESG & Sustainability Research", text: "Responsible investment and the transition.", art: "turbines", href: "/insights/esg-sustainability" },
        ],
      },
      { type: "articles" },
    ],
  },
  {
    id: "page-insights-thinking",
    route: "/insights/investment-thinking",
    label: "Investment Thinking",
    category: "Insights",
    description: "Notes on diversification, allocation and investment philosophy.",
    sources: ["C25 pp4–10"],
    provisional: true,
    hero: { eyebrow, heading: "Investment Thinking", intro: "How we think about diversification, allocation and risk.", art: "executive" },
    sections: [{ type: "articles", category: "investment-thinking" }],
  },
  {
    id: "page-insights-esg",
    route: "/insights/esg-sustainability",
    label: "ESG & Sustainability Research",
    category: "Insights",
    description: "Notes on responsible investment, mining and metals, and the climate transition.",
    sources: ["N25 pp6–19"],
    provisional: true,
    hero: { eyebrow, heading: "ESG & Sustainability Research", intro: "Responsible investment themes and what remains to be verified.", art: "turbines" },
    sections: [{ type: "articles", category: "esg-sustainability" }],
  },
];
