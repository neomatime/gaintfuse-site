import type { PageRecord } from "../types";

export const aboutPages: PageRecord[] = [
  {
    id: "page-about",
    route: "/about",
    label: "About Giantfuse",
    category: "About",
    description: "An alternative asset manager creating access to alternative ideas and institutional-quality managers.",
    keywords: ["company", "who we are", "alternative asset manager"],
    sources: ["C25 p2", "C25 p4", "C25 p5", "Client website wording supplied 2026-12-11 (profile, purpose, vision, mission, values, clients, approach)"],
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
        heading: "An asset manager specialised in alternative investments.",
        body: [
          "Giantfuse Capital Partners is an asset manager specialized in alternative investments, providing innovative world-class investment products and solutions to institutions, family groups and qualified high net worth investors.",
          "Our mission is to develop the investment adviser into a large scale investment firm that will provide dividend income, capital appreciation, and interest income to the Company’s investors and senior directors, and to utilize a variety of methods and strategies to make investment decisions and recommendations. The Adviser’s investment goal is to produce superior long-term, risk-adjusted capital appreciation through its portfolio of long, short, and private investments in global markets.",
        ],
        facts: [
          { title: "2014", text: "Year established" },
          { title: "Sandton", text: "Johannesburg, South Africa" },
          { title: "Institutional", text: "Investor focus" },
          { title: "Alternative", text: "Investment manager" },
        ],
      },
      {
        type: "pillars",
        tone: "dark",
        eyebrow: "What guides us",
        heading: "Our purpose, vision and mission.",
        items: [
          { icon: "target", title: "Our Purpose", text: "To build enduring value for our investors and stakeholders through disciplined investment and responsible stewardship." },
          { icon: "eye", title: "Our Vision", text: "To be the partner of choice for alternative investment solutions in Africa and beyond." },
          { icon: "flag", title: "Our Mission", text: "To deliver superior risk-adjusted returns by investing with insight, integrity and long-term conviction." },
        ],
      },
      {
        type: "split",
        eyebrow: "Our perspective",
        heading: "Enhancing outcomes through diversification, value and risk control.",
        body: ["We design investment solutions that aim to solve real challenges investors face with traditional assets, through a diversified, opportunistic and risk-controlled approach across global markets."],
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
        body: ["We partner with sophisticated investors who seek long-term value and strategic access to private market opportunities."],
        checks: ["Institutional Investors", "Family Investment Groups", "Qualified High-Net-Worth Investors"],
      },
      {
        type: "pillars",
        numbered: true,
        eyebrow: "Our investment approach",
        heading: "A structured, disciplined process.",
        intro: "A structured, disciplined process designed to unlock value and manage risk.",
        items: [
          { title: "Opportunity Sourcing", text: "Access to high-quality, differentiated opportunities." },
          { title: "Rigorous Due Diligence", text: "Deep analysis, insight and independent thinking." },
          { title: "Disciplined Allocation", text: "Investing with a clear focus on risk-adjusted returns." },
          { title: "Active Value Creation", text: "Driving growth, resilience and sustainable value." },
          { title: "Long-Term Outcomes", text: "Delivering enduring value for our investors and society." },
        ],
      },
      {
        type: "split",
        eyebrow: "Our history",
        heading: "Built on investment expertise and a deep understanding of markets.",
        body: ["Giantfuse brings together investment experience, research depth and a global network to deliver long-term, risk-adjusted returns for our investors."],
        link: { label: "Our journey", href: "/about/values" },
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
