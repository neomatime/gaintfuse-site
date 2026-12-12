import type { ArtKey, Link } from "./types";

export type MenuSection = { id: string; label: string; href: string; intro: string; art: ArtKey; links: Link[] };

export const menuSections: MenuSection[] = [
  {
    id: "about", label: "About", href: "/about", art: "corridor",
    intro: "Who we are, what we stand for and the clients we serve.",
    links: [
      { label: "About Giantfuse", href: "/about" },
      { label: "Our Values", href: "/about/values" },
      { label: "Our Clients", href: "/about/clients" },
    ],
  },
  {
    id: "investment-approach", label: "Investment Approach", href: "/investment-approach", art: "mist",
    intro: "How we invest, build portfolios and manage risk.",
    links: [
      { label: "Approach Overview", href: "/investment-approach" },
      { label: "Investment Philosophy", href: "/investment-approach/philosophy" },
      { label: "Strategic Asset Allocation", href: "/investment-approach/strategic-asset-allocation" },
      { label: "Tactical Asset Allocation", href: "/investment-approach/tactical-asset-allocation" },
      { label: "Portfolio Construction", href: "/investment-approach/portfolio-construction" },
      { label: "Risk Management", href: "/investment-approach/risk-management" },
    ],
  },
  {
    id: "strategies", label: "Strategies", href: "/strategies", art: "mine",
    intro: "A focused suite of strategies across global markets.",
    links: [
      { label: "Strategies Overview", href: "/strategies" },
      { label: "Multi-Strategy", href: "/strategies/multi-strategy" },
      { label: "Long/Short Equities", href: "/strategies/long-short-equities" },
      { label: "Fixed Income", href: "/strategies/fixed-income" },
      { label: "Commodities", href: "/strategies/commodities" },
    ],
  },
  {
    id: "insights", label: "Insights", href: "/insights", art: "documents",
    intro: "Our latest thinking on markets, opportunities and long-term trends.",
    links: [
      { label: "Insights Overview", href: "/insights" },
      { label: "Investment Thinking", href: "/insights/investment-thinking" },
      { label: "ESG & Sustainability Research", href: "/insights/esg-sustainability" },
    ],
  },
  {
    id: "responsibility", label: "Responsibility", href: "/responsibility", art: "turbines",
    intro: "Our commitment to responsible investing and lasting impact.",
    links: [
      { label: "Responsibility Overview", href: "/responsibility" },
      { label: "ESG & Impact Investing", href: "/responsibility/esg-impact-investing" },
      { label: "Stewardship & Governance", href: "/responsibility/stewardship-governance" },
      { label: "The Pathway to Net Zero", href: "/responsibility/net-zero" },
      { label: "Community Impact", href: "/responsibility/community-impact" },
    ],
  },
];

export const legalLinks: Link[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Investment Disclaimer", href: "/investment-disclaimer" },
];

export const chrome = {
  id: "site-chrome",
  announcement: "A long-term investment partner for a changing world.",
  /**
   * Lines that run across the announcement bar. Every line repeats wording already on the pages it
   * links to (about, values, clients, strategies, responsibility, company details): nothing here is
   * new copy, so nothing needs separate approval beyond those pages.
   */
  ticker: [
    { text: "An alternative investment and asset management firm focused on diversification, value and risk control.", href: "/about" },
    { label: "Our values", text: "Partnership · Client Service · Integrity · Excellence", href: "/about/our-values" },
    { label: "Our strategies", text: "Multi-Strategy · Long/Short Equities · Fixed Income · Commodities", href: "/strategies" },
    { label: "Who we serve", text: "Institutional Investors · Family Investment Groups · Qualified High-Net-Worth Investors", href: "/about/our-clients" },
    { text: "Investing for a more sustainable and resilient world.", href: "/responsibility" },
    { label: "Sandton, Johannesburg", text: "Monday – Friday, 08:30 – 17:00 SAST", href: "/contact" },
  ] as { label?: string; text: string; href: string }[],
};

/** Who is asking for investor access. Each choice leads to the sign-in page, which notes the choice. */
export const accessChoices = [
  { id: "institutional", label: "Institutional investors", text: "Pension funds, insurers, endowments and other long-term investors." },
  { id: "wealth", label: "Wealth and individual investors", text: "Family offices, high-net-worth and individual investors." },
  { id: "media", label: "Media", text: "Press and media enquiries." },
  { id: "other", label: "Someone else", text: "Anyone else with a Giantfuse enquiry." },
] as const;
