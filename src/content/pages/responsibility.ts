import type { PageRecord } from "../types";

const base = "/responsibility";
const eyebrow = "Responsibility";

export const responsibilityPages: PageRecord[] = [
  {
    id: "page-responsibility",
    route: base,
    label: "Responsibility Overview",
    category: "Responsibility",
    description: "ESG and impact investing, stewardship, the pathway to net zero and community impact.",
    keywords: ["ESG", "sustainability", "responsible investment"],
    sources: ["C25 p14", "N25 p9"],
    provisional: true,
    hero: { eyebrow, heading: "Investing for a more sustainable and resilient world.", intro: "Environmental, social and governance factors are tools for identifying investment risk and opportunity.", art: "mist" },
    sections: [
      {
        type: "split",
        heading: "Responsible investment, considered strategy by strategy.",
        body: ["There is a range of practice in how ESG data and analysis are applied across our offerings. Not every offering is an ESG product."],
      },
      {
        type: "cards",
        items: [
          { title: "ESG & Impact Investing", text: "Five categories of application.", art: "turbines", href: `${base}/esg-impact-investing` },
          { title: "Stewardship & Governance", text: "Oversight, voting and engagement.", art: "meeting", href: `${base}/stewardship-governance` },
          { title: "The Pathway to Net Zero", text: "Stated goals and open questions.", art: "coast", href: `${base}/net-zero` },
          { title: "Community Impact", text: "Water and enterprise development.", art: "farm", href: `${base}/community-impact` },
        ],
      },
    ],
  },
  {
    id: "page-esg",
    route: `${base}/esg-impact-investing`,
    label: "ESG & Impact Investing",
    category: "Responsibility",
    description: "ESG Integrated, Aligned, Enhanced, Impact and Catalyst: how ESG analysis may be applied.",
    keywords: ["ESG integrated", "impact", "catalyst"],
    sources: ["C25 p14", "N25 p25"],
    provisional: true,
    hero: { eyebrow, heading: "ESG & Impact Investing", intro: "A spectrum of ways ESG information may inform investment.", art: "turbines" },
    sections: [
      {
        type: "split",
        heading: "ESG as a tool for identifying risk and capturing opportunity.",
        body: [
          "At Giantfuse Capital Partners, we believe environmental, social and governance (ESG) factors are important tools for identifying investment risk and capturing opportunity. Our investment teams across equities, fixed income, liquidity and alternatives may analyse ESG information in a manner consistent with the investment style and specific strategy guidelines. ESG factors may be used to set exclusions, drive tilts, or seek to select securities with strong ESG ratings.",
          "Among our investment offerings, there is a range of practice in how ESG data and analysis are applied. Our ESG and impact investing occurs across a spectrum of five categories.",
        ],
      },
      {
        type: "steps",
        heading: "Five categories",
        items: [
          { title: "ESG Integrated", text: "ESG analysis may inform how we evaluate companies and issuers." },
          { title: "ESG Aligned", text: "ESG criteria are used to screen out companies and issuers." },
          { title: "ESG Enhanced", text: "ESG analysis informs how we evaluate companies, the universe of eligible securities and our portfolio construction process." },
          { title: "ESG Impact", text: "Capital is invested to seek to benefit from or accelerate specific ESG trends." },
          { title: "ESG Catalyst", text: "Strategies that seek to advance diversity among capital market participants." },
        ],
      },
      {
        type: "media",
        art: "farm",
        heading: "Where integration may apply",
        checks: ["Fundamental equity", "Fixed income", "Quantitative investment strategies", "Alternative investments and manager selection"],
      },
    ],
  },
  {
    id: "page-stewardship",
    route: `${base}/stewardship-governance`,
    label: "Stewardship & Governance",
    category: "Responsibility",
    description: "Stewardship as the responsible allocation, management and oversight of capital.",
    keywords: ["proxy voting", "engagement", "governance"],
    sources: ["N25 pp11–14"],
    provisional: true,
    hero: { eyebrow, heading: "Stewardship & Governance", intro: "Responsible allocation, management and oversight of capital for long-term value.", art: "meeting" },
    sections: [
      {
        type: "split",
        heading: "Stewardship is part of the investment process.",
        body: ["We consider corporate strategy, financing, management incentives, resource use, regulation, environmental impact and the effect on consumers, workers and communities."],
      },
      {
        type: "band",
        items: [
          { icon: "shield", title: "Proxy voting", text: "Where clients delegate voting to us, votes seek to support long-term shareholder value, free of conflicts of interest." },
          { icon: "handshake", title: "Engagement", text: "Proactive, outcomes-based dialogue with company management." },
          { icon: "globe", title: "Industry leadership", text: "Collaborating to share insight and build better active ownership practice." },
        ],
      },
      {
        type: "media",
        art: "plaza",
        heading: "Engagement focus recorded for 2021–2022",
        body: ["Historical focus list. A current list has not been supplied."],
        checks: ["Accelerating the climate transition", "Driving inclusive growth", "Promoting strong corporate governance"],
      },
      { type: "notice", label: "Pending confirmation", body: ["Current board and committee oversight arrangements, stewardship team structure and voting policy will be published once confirmed."] },
    ],
  },
  {
    id: "page-net-zero",
    route: `${base}/net-zero`,
    label: "The Pathway to Net Zero",
    category: "Responsibility",
    description: "A 2050-or-sooner net zero goal stated in 2022, two near-term goals, and progress not yet verified.",
    keywords: ["climate", "emissions", "2050", "Paris"],
    sources: ["N25 pp4–5"],
    provisional: true,
    hero: { eyebrow, heading: "The Pathway to Net Zero", intro: "Goals as stated in 2022. Progress against the 2025 milestones has not been verified.", art: "coast" },
    sections: [
      {
        type: "split",
        heading: "A long-term climate goal.",
        body: [
          "In 2022, a goal was announced to achieve net zero greenhouse gas emissions by 2050 or sooner across direct global private equity and global credit investments.",
          "A goal is a statement of intent. It is not a report of results.",
        ],
      },
      {
        type: "grid",
        heading: "Near-term goals set in 2022",
        items: [
          { icon: "target", title: "Goal 1 · by 2025", text: "75% of in-scope companies’ Scope 1 and 2 emissions to be covered by Paris-aligned climate goals." },
          { icon: "target", title: "Goal 2 · from 2025", text: "New direct, majority-owned corporate private equity and mining portfolio companies to set Paris-aligned climate goals within two years of ownership." },
        ],
      },
      {
        type: "notice",
        label: "Status: not verified",
        body: [
          "The 2025 milestone date has passed. No evidence of achievement or progress has been supplied, and none is implied here.",
          "The scope definitions for these goals are being reconciled and confirmed.",
        ],
      },
      { type: "cta", heading: "How we think about stewardship and engagement.", link: { label: "Stewardship & Governance", href: `${base}/stewardship-governance` } },
    ],
  },
  {
    id: "page-community",
    route: `${base}/community-impact`,
    label: "Community Impact",
    category: "Responsibility",
    description: "A water purification programme in the Free State and support for enterprise development.",
    keywords: ["water", "Mafube", "entrepreneurship", "enterprise development"],
    sources: ["N25 pp30, 32"],
    provisional: true,
    hero: { eyebrow, heading: "Community Impact", intro: "Clean water, enterprise development and giving back to the community.", art: "farm" },
    sections: [
      {
        type: "split",
        heading: "Water purification in the Free State.",
        body: [
          "Our source material describes a water purification programme in the Free State Province and Mafube District Municipality, reflecting a commitment to clean water, renewable energy, environmental protection and community benefit.",
          "Programme status and outcomes have not yet been verified, so none are reported.",
        ],
      },
      {
        type: "steps",
        heading: "Enterprise development",
        items: [
          { title: "Necessity-driven entrepreneurs", text: "People without access to formal wage employment who generate income to sustain their livelihoods." },
          { title: "Opportunity-driven entrepreneurs", text: "Young people who pursue an identified opportunity with a clear plan." },
          { title: "Growth-oriented entrepreneurs", text: "Youth with entrepreneurial talent building businesses with higher job-creation potential." },
        ],
      },
      { type: "notice", label: "Imagery", body: ["Imagery on this website is illustrative. It does not depict a Giantfuse project, facility or investment."] },
    ],
  },
];
