import type { PageRecord } from "../types";

export const homePages: PageRecord[] = [
  {
    id: "page-home",
    route: "/",
    label: "Home",
    category: "Company",
    description:
      "Giantfuse Capital Partners is an alternative asset manager that strives to enhance portfolio outcomes through a diversified, value-oriented and risk-controlled approach.",
    keywords: ["alternative asset manager", "multi-asset", "diversification"],
    sources: ["C25 p2", "C25 p4", "N25 p9", "Client screenshot 2026-12-11", "Award screenshot supplied 2026-12-12"],
    // Hero wording supplied by the client on 11 December 2026.
    hero: {
      eyebrow: "Alternative investments",
      heading: "The Age of",
      highlight: "Possibilities",
      intro:
        "Giantfuse Capital Partners is a multi-strategy alternative asset manager delivering long-term value through disciplined strategies across equities, fixed income and commodities.",
      art: "peaks",
      link: { label: "Explore our strategies", href: "/strategies" },
      secondary: { label: "Contact us", href: "/contact" },
      rail: [
        { label: "Long/Short Equities", href: "/strategies/long-short-equities" },
        { label: "Fixed Income", href: "/strategies/fixed-income" },
        { label: "Commodities", href: "/strategies/commodities" },
      ],
    },
    sections: [
      {
        type: "split",
        eyebrow: "About Giantfuse",
        heading: "A disciplined investment partner for long-term value.",
        body: [
          "Giantfuse Capital Partners is an alternative asset manager that strives to enhance portfolio outcomes by creating access to alternative ideas and institutional-quality managers.",
        ],
        link: { label: "Learn more", href: "/about" },
      },
      { type: "performance", datasetId: "dataset-performance-client" },
      {
        type: "award",
        year: "2025",
        title: "Investment Excellence Awards",
        issuer: "Wealth & Finance",
        text: "Giantfuse Capital Partners is one of the 2025 winners of the Investment Excellence Awards at Wealth & Finance.",
        source: "https://wealthandfinance.digital/hall-of-fame/investment-excellence-awards-2025/",
      },
      {
        type: "band",
        eyebrow: "Our investment approach",
        heading: "A flexible, multi-asset approach built on conviction, discipline and risk control.",
        art: "meeting",
        items: [
          { icon: "layers", title: "Diversification", text: "A broad opportunity set across global markets and asset classes." },
          { icon: "bars", title: "Value creation", text: "Investing in quality opportunities with a long-term horizon." },
          { icon: "shield", title: "Risk control", text: "A disciplined, research-led approach to managing risk." },
        ],
      },
      {
        type: "cards",
        eyebrow: "Our strategies",
        heading: "A focused suite of investment strategies.",
        intro: "A diversified set of strategies designed to deliver attractive, risk-adjusted returns across market cycles.",
        link: { label: "Explore strategies", href: "/strategies" },
        items: [
          { title: "Multi-Strategy", text: "A broad, diversified approach across asset classes.", art: "plaza", href: "/strategies/multi-strategy" },
          { title: "Long/Short Equities", text: "High-conviction investing with a focused, flexible mandate.", art: "documents", href: "/strategies/long-short-equities" },
          { title: "Fixed Income", text: "Alternative credit strategies for attractive, risk-adjusted returns.", art: "coast", href: "/strategies/fixed-income" },
          { title: "Commodities", text: "Global commodity opportunities driven by structural change.", art: "mine", href: "/strategies/commodities" },
        ],
      },
      {
        type: "feature",
        panels: [
          {
            eyebrow: "Responsibility",
            heading: "Investing for a more sustainable and resilient world.",
            link: { label: "Explore our approach", href: "/responsibility" },
            art: "mist",
          },
          {
            eyebrow: "Insights",
            heading: "Perspectives that matter.",
            body: "Our latest thinking on markets, investment opportunities and the forces shaping capital today.",
            link: { label: "Explore insights", href: "/insights" },
          },
        ],
      },
    ],
  },
];
