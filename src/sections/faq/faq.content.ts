export interface FaqItemContent {
  readonly question: string;
  readonly answer: string;
}

export const faqContent = {
  heading: {
    eyebrow: "FAQ",
    title: "Questions founders ask.",
  },
  items: [
    {
      question: "Will this get my WhatsApp number banned?",
      answer:
        "Onlyfold AI runs on Meta's official WhatsApp Business Platform and follows its messaging rules. Delivery still depends on consent, message quality and your account's standing, so no provider can promise a number is never restricted.",
    },
    {
      question: "Do I need technical skills to set it up?",
      answer:
        "No. Our team sets it up, connects your lead sources and trains the AI during onboarding.",
    },
    {
      question: "How fast does it go live?",
      answer: "Usually 48 to 72 hours from kickoff.",
    },
    {
      question: "What if it doesn't work for us?",
      answer:
        "We tune it with you until it does. If it still falls short of what we projected, a refund applies under our terms.",
    },
    {
      question: "How is this different from AiSensy, Wati or Meta's free AI?",
      answer:
        "Those are broadcast tools. Onlyfold runs your sales pipeline: it qualifies, follows up and hands hot leads to your reps.",
    },
    {
      question: "We already have a CRM. Why Onlyfold AI?",
      answer:
        "Onlyfold sits between your lead sources and your CRM. It does the qualifying and chasing, so only sales-ready leads reach it.",
    },
    {
      question: "Will the AI say the wrong thing to my leads?",
      answer:
        "It answers only from the products, prices and FAQs we set up together, inside guardrails you approve.",
    },
  ] satisfies readonly FaqItemContent[],
} as const;
