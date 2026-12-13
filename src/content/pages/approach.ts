import type { PageRecord } from "../types";

const base = "/investment-approach";
const eyebrow = "Investment approach";

export const approachPages: PageRecord[] = [
  {
    id: "page-approach",
    route: base,
    label: "Approach Overview",
    category: "Investment Approach",
    description: "A flexible, multi-asset approach combining strategic allocation, tactical positioning and risk control.",
    keywords: ["process", "multi-asset"],
    sources: ["C25 p4", "C25 p10", "C25 p11"],
    hero: {
      eyebrow,
      heading: "A disciplined approach to long-term value.",
      intro: "Our investment approach combines strategic allocation, active management and robust risk control to deliver consistent, risk-adjusted returns.",
      art: "skyline",
      link: { label: "Explore our approach", href: `${base}/philosophy` },
    },
    sections: [
      { type: "split", heading: "A proven process built for enduring outperformance.", body: ["We take a flexible, multi-asset approach, backed by research, conviction and a deep understanding of global markets."] },
      {
        type: "band",
        items: [
          { icon: "layers", title: "Philosophy", text: "A long-term, value-oriented mindset.", href: `${base}/philosophy` },
          { icon: "bars", title: "Allocation", text: "Strategic and tactical across market cycles.", href: `${base}/strategic-asset-allocation` },
          { icon: "globe", title: "Construction", text: "Focused, diversified portfolios.", href: `${base}/portfolio-construction` },
          { icon: "shield", title: "Risk management", text: "A disciplined framework to manage risk.", href: `${base}/risk-management` },
        ],
      },
      {
        type: "steps",
        heading: "How the process fits together.",
        items: [
          { title: "Philosophy", text: "Quality companies at a reasonable price, held with high conviction.", href: `${base}/philosophy` },
          { title: "Strategic allocation", text: "A long-term framework that defines structural exposure across asset classes.", href: `${base}/strategic-asset-allocation` },
          { title: "Tactical allocation", text: "Exposures adjusted as market conditions change and opportunities emerge.", href: `${base}/tactical-asset-allocation` },
          { title: "Portfolio construction", text: "High-conviction investments combined with diversification into focused portfolios.", href: `${base}/portfolio-construction` },
          { title: "Risk management", text: "Risk identified, measured, controlled and overseen throughout the process.", href: `${base}/risk-management` },
        ],
      },
      { type: "allocation", datasetId: "dataset-allocation-c25", show: "both" },
      {
        type: "split",
        heading: "Where the approach is applied.",
        body: ["The same process sits behind each Giantfuse strategy, from long/short equities to multi-strategy and multi-asset solutions."],
        link: { label: "View our strategies", href: "/strategies" },
      },
    ],
  },
  {
    id: "page-philosophy",
    route: `${base}/philosophy`,
    label: "Investment Philosophy",
    category: "Investment Approach",
    description: "Raising the bar for diversification: superior performance with less-than-commensurate risk.",
    keywords: ["value", "conviction", "quality", "diversification"],
    sources: ["C25 p4", "C25 p5", "C25 p8"],
    hero: { eyebrow, heading: "Investment Philosophy", intro: "Raising the bar for diversification.", art: "mist" },
    sections: [
      { type: "split", heading: "Raising the bar for diversification.", body: ["Our philosophy derives from an uncorrelated strategy we apply to our investors’ portfolios to improve risk-adjusted returns."] },
      {
        type: "split",
        heading: "Superior performance with less-than-commensurate risk.",
        body: ["Our goal is not superior investment performance but superior performance with less-than-commensurate risk. Above-average gains in good times are not necessarily proof of a manager’s skill; it takes superior performance in bad times to prove that those good-time gains were earned through skill, not simply the acceptance of above-average risk."],
      },
      {
        type: "cards",
        items: [
          { title: "Quality", text: "Quality companies at a reasonable price, then growth, mean-reversion and re-pricing opportunities.", art: "plaza", href: "/strategies/long-short-equities" },
          { title: "Conviction", text: "High-conviction calls held through the market cycle, without shying away from volatility.", art: "facade", href: `${base}/portfolio-construction` },
          { title: "Flexibility", text: "A focused portfolio with a flexible mandate, not bound to any specific asset class.", art: "executive", href: `${base}/risk-management` },
        ],
      },
    ],
  },
  {
    id: "page-saa",
    route: `${base}/strategic-asset-allocation`,
    label: "Strategic Asset Allocation",
    category: "Investment Approach",
    description: "Setting the foundation: a long-term strategic allocation informed by research.",
    keywords: ["SAA", "allocation", "foundation"],
    sources: ["C25 p7", "C25 p10"],
    hero: { eyebrow, heading: "Strategic Asset Allocation", intro: "A long-term framework that defines our structural exposure across asset classes.", art: "documents" },
    sections: [
      { type: "split", heading: "The foundation of portfolio outcomes.", body: ["Our strategic asset allocation (SAA) reflects our long-term view of risk, return and diversification across global markets."] },
      {
        type: "donut",
        datasetId: "dataset-allocation-c25",
        benefits: ["Long-term, diversified exposure", "Aligned to risk and return objectives", "Designed for capital resilience", "Adaptable to market evolution"],
      },
    ],
  },
  {
    id: "page-taa",
    route: `${base}/tactical-asset-allocation`,
    label: "Tactical Asset Allocation",
    category: "Investment Approach",
    description: "Capitalising on near-term market opportunities within a risk-managed framework.",
    keywords: ["TAA", "allocation", "opportunity"],
    sources: ["C25 p7", "C25 p10"],
    hero: { eyebrow, heading: "Tactical Asset Allocation", intro: "Active, dynamic positioning to capture near-term opportunities.", art: "coast" },
    sections: [
      { type: "split", heading: "A flexible and opportunistic approach.", body: ["Our tactical asset allocation (TAA) allows us to adjust portfolio exposures in response to changing market conditions and emerging opportunities."] },
      {
        type: "steps",
        variant: "circles",
        items: [
          { title: "Assess", text: "Evaluate market conditions and risks." },
          { title: "Identify", text: "Spot relative value and dislocations." },
          { title: "Position", text: "Adjust exposures with conviction." },
          { title: "Monitor", text: "Continuously review and rebalance." },
        ],
      },
      { type: "allocation", datasetId: "dataset-allocation-c25", show: "both" },
    ],
  },
  {
    id: "page-construction",
    route: `${base}/portfolio-construction`,
    label: "Portfolio Construction",
    category: "Investment Approach",
    description: "Combining asset classes and strategies into focused, diversified portfolio solutions.",
    keywords: ["portfolio", "solutions", "ETF"],
    sources: ["C25 p8", "C25 p11", "C25 p12"],
    hero: { eyebrow, heading: "Portfolio Construction", intro: "Building focused, diversified portfolios designed to deliver consistent returns.", art: "meeting" },
    sections: [
      { type: "split", heading: "From conviction to a resilient portfolio.", body: ["We construct portfolios by combining high-conviction investments, diversification and risk management to deliver attractive, long-term outcomes."] },
      {
        type: "pyramid",
        items: [
          { title: "Conviction", text: "High-quality opportunities with attractive return potential." },
          { title: "Diversification", text: "Across asset classes, regions and strategies." },
          { title: "Risk management", text: "Purposeful risk control to preserve capital." },
          { title: "Portfolio outcome", text: "A resilient portfolio designed for long-term value creation." },
        ],
      },
    ],
  },
  {
    id: "page-risk",
    route: `${base}/risk-management`,
    label: "Risk Management",
    category: "Investment Approach",
    description: "Navigating changing markets through a purposeful employment of risk.",
    keywords: ["risk control", "risk assets"],
    sources: ["C25 p4", "C25 p11"],
    hero: { eyebrow, heading: "Risk Management", intro: "A disciplined framework to identify, measure and manage risk.", art: "facade" },
    sections: [
      { type: "split", heading: "Managing risk with purpose.", body: ["We integrate risk management across the investment process to preserve capital, enhance resilience and support consistent, long-term returns."] },
      {
        type: "grid",
        variant: "centred",
        items: [
          { icon: "shield", title: "Risk identification", text: "Proactively assess and understand risks." },
          { icon: "layers", title: "Risk measurement", text: "Quantify and monitor portfolio exposures." },
          { icon: "sliders", title: "Risk control", text: "Apply clear limits and mitigation strategies." },
          { icon: "bars", title: "Risk oversight", text: "Continuous review by an experienced team." },
        ],
      },
    ],
  },
];
