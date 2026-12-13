import type { PageRecord } from "../types";

export const aboutPages: PageRecord[] = [
  {
    id: "page-about",
    route: "/about",
    label: "About Giantfuse",
    category: "About",
    description: "An alternative asset manager creating access to alternative ideas and institutional-quality managers.",
    keywords: ["company", "who we are", "alternative asset manager"],
    sources: ["C25 p2", "C25 p4", "C25 p9", "N25 p9 (values)", "Founding year supplied by the user 2026-12-13", "Award screenshot supplied 2026-12-12"],
    hero: {
      eyebrow: "About Giantfuse",
      heading: "A disciplined investment partner for long-term value.",
      intro: "Giantfuse Capital Partners is an alternative asset manager that strives to enhance portfolio outcomes by creating access to alternative ideas and institutional-quality managers.",
      art: "peaks",
    },
    sections: [
      {
        type: "stats",
        items: [
          { title: "Multi-Strategy", text: "Investment platform" },
          { title: "Global", text: "Investment reach" },
          { title: "Long-Term", text: "Capital growth" },
        ],
      },
      {
        type: "profile",
        eyebrow: "Who we are",
        heading: "An alternative asset manager.",
        body: [
          "Giantfuse Capital Partners is an alternative asset manager that strives to enhance portfolio outcomes by creating access to alternative ideas and institutional-quality managers. We design products that attempt to solve some of the challenges investors face with traditional assets.",
          "The strategy capitalises on Giantfuse’s highest-conviction ideas through an unconstrained, multi-strategy approach to emerging markets across the capital structure, which has allowed us to cultivate a diversified mix of global investment strategies. We emphasise an opportunistic, value-oriented and risk-controlled approach to investing.",
        ],
        facts: [
          { title: "2018", text: "Year established" },
          { title: "Sandton", text: "Johannesburg, South Africa" },
          { title: "Institutional", text: "Investor focus" },
          { title: "Alternative", text: "Investment manager" },
        ],
      },
      {
        type: "award",
        year: "2025",
        title: "Investment Excellence Awards",
        issuer: "Wealth & Finance",
        text: "Giantfuse Capital Partners is one of the 2025 winners of the Investment Excellence Awards at Wealth & Finance.",
        source: "https://wealthandfinance.digital/hall-of-fame/investment-excellence-awards-2025/",
      },
      {
        type: "split",
        eyebrow: "Our investment strategy",
        heading: "A flexible mandate, led by conviction.",
        body: ["A strategic allocation is used to achieve the investment objectives. The portfolio follows a flexible mandate and is not bound to any specific asset class. It stays focused, holding high-conviction calls through the market cycle, and aims to generate alpha primarily by investing in quality companies at a reasonable price, and secondarily through growth, mean-reversion and re-pricing opportunities."],
        link: { label: "Our investment approach", href: "/investment-approach" },
      },
      {
        type: "band",
        eyebrow: "Our investment focus",
        art: "meeting",
        items: [
          { icon: "layers", title: "Diversification", text: "Across asset classes and global markets." },
          { icon: "bars", title: "Value", text: "Investing in quality opportunities." },
          { icon: "shield", title: "Risk control", text: "A disciplined and selective approach." },
          { icon: "globe", title: "Global access", text: "Institutional-quality investment opportunities." },
        ],
      },
      {
        type: "split",
        eyebrow: "Our investment objective",
        heading: "Long-term capital growth, without incommensurate risk.",
        body: ["We aim to maximise total returns over the long term for investors by actively investing across different asset classes in a disciplined manner, providing diversification benefits that serve to smooth returns, reduce volatility and decrease asset-class and single-strategy risks."],
      },
      {
        type: "pillars",
        tone: "paper",
        eyebrow: "Our values",
        heading: "Our core values.",
        intro: "The principles that guide how we invest, operate and build lasting partnerships.",
        items: [
          { icon: "users", title: "Partnership", text: "Growing with our investors and stakeholders." },
          { icon: "chat", title: "Client Service", text: "Putting our clients’ needs at the centre of everything we do." },
          { icon: "shield", title: "Integrity", text: "Doing what is right, always." },
          { icon: "bars", title: "Excellence", text: "Pursuing the highest standard in everything we deliver." },
        ],
      },
      {
        type: "media",
        art: "mist",
        heading: "Who we serve",
        body: ["We have earned the confidence of investors both locally and globally by offering distinctive solutions, diverse insights and an exceptional client experience."],
        checks: ["Institutional investors", "Wealth and retail investors"],
      },
    ],
  },
  {
    id: "page-values",
    route: "/about/values",
    label: "Our Values",
    category: "About",
    description: "Partnership, Client Service, Integrity and Excellence: the values that guide Giantfuse Capital Partners.",
    keywords: ["partnership", "client service", "integrity", "excellence"],
    sources: ["N25 p9"],
    hero: { eyebrow: "Our values", heading: "Our values guide how we invest, partner and create long-term value.", art: "executive" },
    sections: [
      {
        type: "split",
        heading: "At Giantfuse, our values shape our investment decisions, our partnerships and the way we create lasting impact.",
        body: ["They provide a consistent foundation for delivering on our investment objectives and the trust our clients place in us."],
      },
      {
        type: "cards",
        columns: 2,
        dark: true,
        items: [
          { icon: "layers", title: "Partnership", text: "A long-term mindset, built on alignment and trust.", art: "meeting" },
          { icon: "bars", title: "Client Service", text: "A focused, responsive and solutions-led approach.", art: "corridor" },
          { icon: "shield", title: "Integrity", text: "Upholding the highest standards in everything we do.", art: "facade" },
          { icon: "target", title: "Excellence", text: "A commitment to discipline, rigour and continuous improvement.", art: "plaza" },
        ],
      },
      { type: "cta", tone: "light", heading: "A values-led partner for a changing world.", link: { label: "Meet our team", href: "/contact" } },
    ],
  },
  {
    id: "page-clients",
    route: "/about/clients",
    label: "Our Clients",
    category: "About",
    description: "Investment solutions for institutional, wealth and retail investors, locally and globally.",
    keywords: ["institutional investors", "wealth", "retail"],
    sources: ["C25 p9"],
    hero: { eyebrow: "Our clients", heading: "Trusted by investors who share our long-term perspective.", art: "corridor" },
    sections: [
      {
        type: "split",
        heading: "We partner with a diverse range of investors who value discipline, transparency and long-term capital growth.",
        body: ["Our solutions are designed to meet the unique objectives of institutional, wealth and individual investors."],
      },
      {
        type: "cards",
        items: [
          { icon: "handshake", title: "Institutional Investors", text: "Pension funds, insurers, endowments and other long-term investors.", art: "plaza", href: "/contact" },
          { icon: "users", title: "Wealth Investors", text: "Family offices and high-net-worth individuals.", art: "meeting", href: "/contact" },
          { icon: "target", title: "Individual Investors", text: "Investors seeking diversified, risk-adjusted exposure.", art: "documents", href: "/contact" },
        ],
      },
      {
        type: "notice",
        label: "Important",
        body: ["Information on this website is general in nature. It is not advice and does not indicate that any product is available or suitable for a particular investor."],
      },
      { type: "cta", tone: "light", heading: "A committed partner to a global investor base.", link: { label: "Contact our team", href: "/contact" } },
    ],
  },
];
