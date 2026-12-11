import type { ArtKey, Item, PageRecord, Section } from "../types";

const riskNote: Section = {
  type: "notice",
  label: "Risk considerations (draft wording for compliance review)",
  body: [
    "The value of investments and any income from them can fall as well as rise, and investors may not recover the amount invested.",
    "Objectives are not guarantees. Diversification and risk management cannot eliminate the possibility of loss.",
    "This page is general information and is not an offer, recommendation or financial advice.",
  ],
};

const enquiry: Section = { type: "cta", heading: "Speak with us about this strategy.", link: { label: "Make an enquiry", href: "/contact" } };

type Detail = {
  slug: string; title: string; art: ArtKey; intro: string; description: string; keywords: string[]; sources: string[];
  pillars: Item[]; overview: string[]; characteristics: string[]; strip: ArtKey; film?: Extract<Section, { type: "film" }>;
};

function strategy(d: Detail): PageRecord {
  const band: Section = { type: "band", items: d.pillars };
  const columns: Section = { type: "columns", heading: "Strategy overview", body: d.overview, asideHeading: "Key characteristics", checks: d.characteristics, art: d.strip };
  return {
    id: `page-strategy-${d.slug}`,
    route: `/strategies/${d.slug}`,
    label: d.title,
    category: "Strategies",
    description: d.description,
    keywords: d.keywords,
    sources: d.sources,
    hero: { eyebrow: "Strategies", heading: d.title, intro: d.intro, art: d.art },
    sections: [band, ...(d.film ? [d.film] : []), columns, riskNote, enquiry],
  };
}

export const strategyPages: PageRecord[] = [
  {
    id: "page-strategies",
    route: "/strategies",
    label: "Strategies Overview",
    category: "Strategies",
    description: "Multi-Strategy, Long/Short Equities, Fixed Income and Commodities.",
    keywords: ["strategy suite"],
    sources: ["C25 p2", "C25 p6", "C25 p7"],
    hero: {
      eyebrow: "Our strategies",
      heading: "A focused suite of investment strategies.",
      intro: "Diversified, conviction-led strategies designed to deliver attractive, risk-adjusted returns across market cycles.",
      art: "skyline",
      link: { label: "Explore our strategies", href: "/strategies/multi-strategy" },
    },
    sections: [
      {
        type: "cards",
        items: [
          { title: "Multi-Strategy", text: "", art: "plaza", href: "/strategies/multi-strategy" },
          { title: "Long/Short Equities", text: "", art: "documents", href: "/strategies/long-short-equities" },
          { title: "Fixed Income", text: "", art: "coast", href: "/strategies/fixed-income" },
          { title: "Commodities", text: "", art: "mine", href: "/strategies/commodities" },
        ],
      },
      {
        type: "split",
        heading: "Built for long-term value creation.",
        body: ["Our strategies provide diversified sources of return, with a focus on capital growth, income and downside resilience."],
        link: { label: "Our investment approach", href: "/investment-approach" },
      },
      riskNote,
    ],
  },
  strategy({
    slug: "multi-strategy",
    title: "Multi-Strategy",
    art: "plaza",
    strip: "facade",
    intro: "A broad, diversified investment strategy designed to deliver consistent, risk-adjusted returns.",
    description: "An unconstrained, multi-strategy approach across asset classes.",
    keywords: ["multi-asset","unconstrained"],
    sources: ["Strategies design board","C25 p7"],
    pillars: [
      { icon: "layers", title: "Diversified exposure", text: "A flexible allocation across multiple asset classes and strategies." },
      { icon: "bars", title: "Risk-adjusted returns", text: "A focus on consistent performance across market cycles." },
      { icon: "shield", title: "Capital preservation", text: "Active risk management to reduce volatility and protect capital." },
    ],
    overview: ["Our Multi-Strategy approach combines uncorrelated and complementary strategies, leveraging our highest-conviction ideas across global markets."],
    characteristics: ["Multi-asset and multi-strategy exposure","Downside-aware portfolio construction","Attractive, risk-adjusted returns","A focus on long-term capital growth"],
    film: {
      type: "film",
      videoId: "tTkAxtqkTtY",
      eyebrow: "Film",
      heading: "Giantfuse at the 121 Mining Investment conference, Cape Town, February 2025.",
      art: "skyline",
      note: "The film plays from YouTube. Nothing is loaded from YouTube until you press play. Film content is pending review and approval.",
    },
  }),
  strategy({
    slug: "long-short-equities",
    title: "Long/Short Equities",
    art: "documents",
    strip: "executive",
    intro: "A high-conviction, actively managed strategy that seeks to generate alpha through long and short positions.",
    description: "A high-conviction, actively managed equity strategy.",
    keywords: ["equities","shares"],
    sources: ["Strategies design board","C25 p6"],
    pillars: [
      { icon: "target", title: "Alpha generation", text: "Identify mispriced opportunities across global markets." },
      { icon: "sliders", title: "Risk discipline", text: "A disciplined approach to position sizing and exposure." },
      { icon: "layers", title: "Flexible exposure", text: "Ability to navigate varying market conditions." },
    ],
    overview: ["A focused, long/short equities strategy that invests in quality companies with attractive valuations and a clear catalyst for re-pricing."],
    characteristics: ["Long and short equity positions","High-conviction, research-led ideas","A disciplined risk framework","Designed to deliver attractive alpha"],
  }),
  strategy({
    slug: "fixed-income",
    title: "Fixed Income",
    art: "coast",
    strip: "mist",
    intro: "An alternative credit strategy that seeks to provide attractive total returns, including a high level of current income and capital appreciation.",
    description: "Alternative credit in semi-liquid and event-driven opportunities.",
    keywords: ["credit","bonds","income","sovereign debt"],
    sources: ["Strategies design board","C25 p6"],
    pillars: [
      { icon: "layers", title: "Income generation", text: "Attractive and sustainable current income." },
      { icon: "bars", title: "Capital appreciation", text: "Opportunity for returns through credit and event-driven strategies." },
      { icon: "shield", title: "Risk management", text: "Active duration and credit risk management." },
    ],
    overview: ["A flexible fixed income strategy with a focus on semi-liquid and event-driven credit, designed to deliver consistent, risk-adjusted returns."],
    characteristics: ["Exposure to sovereign and corporate credit","Event-driven and special situations","Active duration and risk management","A focus on yield and total return"],
  }),
  strategy({
    slug: "commodities",
    title: "Commodities",
    art: "mine",
    strip: "farm",
    intro: "A global commodities strategy that seeks to generate attractive returns by leveraging our team’s market expertise and global presence.",
    description: "Commodity positions across energy, agriculture and metals.",
    keywords: ["energy","agriculture","metals","resources"],
    sources: ["Strategies design board","C25 p6"],
    pillars: [
      { icon: "layers", title: "Global opportunity", text: "Access to opportunities across energy, metals and agriculture." },
      { icon: "bars", title: "Supply and demand focus", text: "A bottom-up, value-driven approach to capturing market inefficiencies." },
      { icon: "shield", title: "Volatility advantage", text: "Designed to capitalise on periods of market dislocation." },
    ],
    overview: ["A focused commodities strategy that captures opportunities across key resource markets, including energy, agricultural commodities and metals."],
    characteristics: ["Exposure to key global commodity markets","A value-driven, bottom-up investment approach","Benefit from market volatility and supply dynamics","A focus on attractive, risk-adjusted returns"],
  }),
];
