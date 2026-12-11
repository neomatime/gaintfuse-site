import type { ArticleRecord } from "../types";

/** Source-derived drafts. No author or publication date exists yet, so none is shown. */
export const articles: ArticleRecord[] = [
  {
    id: "article-diversification",
    slug: "raising-the-bar-for-diversification",
    category: "investment-thinking",
    title: "Raising the bar for diversification",
    excerpt: "Why we look for sources of return that do not all move together, and judge performance against the risk taken.",
    art: "documents",
    sources: ["C25 p4", "C25 p5", "C25 p8"],
    body: [
      { heading: "More than holding many things", paragraphs: ["Our philosophy applies strategies intended to be uncorrelated, with the aim of improving risk-adjusted returns for investors’ portfolios.", "Active investment across asset classes in a disciplined manner seeks to smooth returns, reduce volatility and lessen asset class and single-strategy risk."] },
      { heading: "Performance and risk, together", paragraphs: ["Our goal is not superior performance alone, but performance achieved with less than commensurate risk.", "Gains in favourable markets are not proof of skill. How a portfolio behaves in difficult markets matters."] },
      { heading: "Limits", paragraphs: ["Diversification cannot guarantee a return or prevent loss. Correlations can rise sharply in periods of stress."] },
    ],
  },
  {
    id: "article-allocation",
    slug: "foundation-and-flexibility-in-allocation",
    category: "investment-thinking",
    title: "Foundation and flexibility in asset allocation",
    excerpt: "How a strategic allocation and tactical changes play different roles.",
    art: "plaza",
    sources: ["C25 p10"],
    body: [
      { heading: "The strategic foundation", paragraphs: ["A strategic allocation is intended to serve as the investor’s foundation. It is grounded in five-year capital market assumptions and takes a forward-looking, historically aware view informed by research."] },
      { heading: "Tactical changes", paragraphs: ["Tactical positioning seeks to add value from near-term market opportunities.", "Risk management techniques are used so that tactical changes stay consistent with what investors expect of the strategic allocation."] },
    ],
  },
  {
    id: "article-mining",
    slug: "sustainability-in-mining-and-metals",
    category: "esg-sustainability",
    title: "Sustainability opportunities in mining and metals",
    excerpt: "Metals are essential to the low-carbon transition. Producing them carries real environmental and social risk.",
    art: "mine",
    sources: ["N25 p6", "N25 p8"],
    body: [
      { heading: "Essential materials", paragraphs: ["Metals are used throughout modern life, from buildings and industrial equipment to vehicles and phones. Some, such as platinum in catalytic converters and lithium in electric vehicle batteries, support the move to a lower-carbon economy.", "Their resources are finite and recycling rates remain low, which makes recycling an area to watch."] },
      { heading: "Structural challenges", paragraphs: ["The industry faces challenges relating to working conditions and human rights, and has significant environmental impacts through resource access and waste disposal."] },
      { heading: "What this means for assessment", paragraphs: ["Appropriate risk management plays a central part in how mining companies are assessed."] },
    ],
  },
  {
    id: "article-improvers",
    slug: "esg-improvers-from-aspiration-to-action",
    category: "esg-sustainability",
    title: "ESG improvers: from aspiration to action",
    excerpt: "Looking at the direction of change, not only today’s score.",
    art: "turbines",
    sources: ["N25 p15", "N25 p19"],
    body: [
      { heading: "A forward view", paragraphs: ["ESG assessment is moving from backward-looking metrics towards a view of where a company is heading.", "Companies that have not traditionally scored well may merit attention where there is credible, significant improvement."] },
      { heading: "Why targets are not enough", paragraphs: ["A stated emissions target does not show how it will be met. Understanding pathways and drivers, supported by engagement, is important to any credible case for impact."] },
      { heading: "Limits", paragraphs: ["Emissions data is incomplete and forecasts are estimates. Historical forecasts are not realised outcomes and are not reproduced here pending verification."] },
    ],
  },
  {
    id: "article-net-zero",
    slug: "pathway-to-net-zero-goals-and-open-questions",
    category: "esg-sustainability",
    title: "The pathway to net zero: goals and open questions",
    excerpt: "What was stated in 2022, and what still needs to be confirmed.",
    art: "coast",
    sources: ["N25 pp4–5"],
    body: [
      { heading: "What net zero means", paragraphs: ["Net zero is generally defined as a balance between human-caused greenhouse gas emissions into the atmosphere and removals over a specific period."] },
      { heading: "What was stated", paragraphs: ["A 2050-or-sooner net zero goal was announced in 2022, with two near-term goals linked to 2025."] },
      { heading: "What remains open", paragraphs: ["Progress against the 2025 goals has not been supplied. Scope and definitions require confirmation. No achievement is claimed."] },
    ],
  },
];
