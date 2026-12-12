/**
 * Answers for the on-page guide. Everything here runs in the visitor's browser: nothing is sent
 * anywhere or stored, and no answer states a figure, return, fee or credential. Wording restates
 * what the website's own pages already say; each answer points to the page it comes from.
 */
export type ReplyLink = { label: string; href: string; external?: boolean };
export type Reply = { text: string; links: ReplyLink[] };

export type AssistantContext = {
  summary: string;
  address: string[];
  hours: string[];
  phone: string;
  email: string;
  whatsappUrl: string;
  investorAccess: boolean;
};

type Topic = { id: string; question: string; keywords: string[]; answer: (c: AssistantContext) => Reply };

const contactLinks = (c: AssistantContext): ReplyLink[] => [
  { label: "Message us on WhatsApp", href: c.whatsappUrl, external: true },
  { label: "Contact page", href: "/contact" },
];

export const topics = (c: AssistantContext): Topic[] => {
  const list: Topic[] = [
    {
      id: "firm",
      question: "What does Giantfuse do?",
      keywords: ["giantfuse", "who", "firm", "company", "about", "do you do", "what do"],
      answer: () => ({ text: c.summary, links: [{ label: "About Giantfuse", href: "/about" }] }),
    },
    {
      id: "approach",
      question: "What is your investment approach?",
      keywords: ["approach", "philosophy", "process", "invest", "allocation", "risk", "portfolio", "method"],
      answer: () => ({
        text: "A flexible, multi-asset approach that combines strategic allocation, active management and risk control, built on a long-term, value-oriented mindset.",
        links: [{ label: "Investment approach", href: "/investment-approach" }, { label: "Risk management", href: "/investment-approach/risk-management" }],
      }),
    },
    {
      id: "strategies",
      question: "Which strategies do you offer?",
      keywords: ["strategy", "strategies", "equities", "fixed income", "commodities", "long/short", "multi", "fund", "products", "offer"],
      answer: () => ({
        text: "Our strategies include Long/Short Equities, Fixed Income and Commodities, alongside multi-strategy solutions. Each page explains the strategy and how it is run.",
        links: [{ label: "All strategies", href: "/strategies" }],
      }),
    },
    {
      id: "contact",
      question: "How do I contact the team?",
      keywords: ["contact", "call", "phone", "email", "whatsapp", "reach", "speak", "talk", "enquiry", "enquire", "message"],
      answer: () => ({
        text: `You can phone ${c.phone}, email ${c.email}, or message the team on WhatsApp.`,
        links: contactLinks(c),
      }),
    },
    {
      id: "office",
      question: "Where are you based?",
      keywords: ["where", "address", "office", "located", "location", "sandton", "johannesburg", "visit", "hours", "open", "directions"],
      answer: () => ({
        text: `${c.address.join(", ")}. Office hours: ${c.hours.join(", ")}.`,
        links: [{ label: "Contact and directions", href: "/contact" }],
      }),
    },
  ];
  if (c.investorAccess) {
    list.push({
      id: "access",
      question: "How do I reach the investor portal?",
      keywords: ["portal", "login", "log in", "sign in", "investor access", "account", "password", "statement"],
      answer: () => ({
        text: "Use the Investor access button in the top navigation and choose the option that describes you. It takes you to the investor sign-in page. This website does not handle passwords.",
        links: [],
      }),
    });
  }
  list.push({
    id: "advice",
    question: "Can you give me investment advice?",
    keywords: ["advice", "advise", "returns", "performance", "fees", "fee", "price", "minimum", "how much", "tax", "recommend", "should i"],
    answer: () => ({
      text: "This website does not give investment advice and does not publish performance, fees or minimums. For anything specific to you, please speak to the team directly.",
      links: contactLinks(c),
    }),
  });
  return list;
};

export const greeting = "Hello, I am the Giantfuse guide. I can point you to the right page or the right person. Please do not type personal or financial details here.";

/** Picks the topic whose keywords best match the text; a miss points to the team and the search page. */
export function reply(text: string, c: AssistantContext): Reply {
  const q = text.toLowerCase();
  let best: { topic: Topic; score: number } | null = null;
  for (const topic of topics(c)) {
    const score = topic.keywords.reduce((n, k) => (q.includes(k) ? n + 1 : n), 0);
    if (score > 0 && (!best || score > best.score)) best = { topic, score };
  }
  if (best) return best.topic.answer(c);
  return {
    text: "I may not have an answer to that here. You can search the website or speak to the team, who will be glad to help.",
    links: [{ label: "Search the website", href: "/search" }, ...contactLinks(c)],
  };
}
