export interface FaqItemContent {
  readonly question: string;
  readonly answer: string;
}

export const faqContent = {
  heading: {
    eyebrow: "FAQ",
    title: "Questions founders ask.",
    description: "Something else? Ask us on WhatsApp.",
  },
  items: [
    {
      question: "Will this get my WhatsApp number banned?",
      answer:
        "Onlyfold AI runs on Meta's official WhatsApp Business Platform and follows its messaging rules. Delivery still depends on consent, message quality and your account's standing, so no provider can promise a number is never restricted.",
    },
    {
      question: "How fast does it go live?",
      answer: "Usually 12 to 24 hours from kickoff.",
    },
    {
      question: "Which languages does it speak?",
      answer:
        "English, Hindi and Hinglish. It replies in whichever one your lead writes in.",
    },
    {
      question: "Do I need technical skills to set it up?",
      answer:
        "No. Our team connects your lead sources, sets up your WhatsApp number and trains the AI on your offers during onboarding.",
    },
    {
      question: "Will the AI say the wrong thing to my leads?",
      answer:
        "It answers only from the products, prices and FAQs we set up together, inside guardrails you approve. Anything it is unsure about goes to your team.",
    },
    {
      question: "How is this different from AiSensy, Wati or Meta’s free AI?",
      answer:
        "Those are broadcast and inbox tools. Onlyfold AI runs your sales pipeline: it qualifies, follows up and hands hot leads to your reps.",
    },
    {
      question: "We already have a CRM. Why Onlyfold AI?",
      answer:
        "Onlyfold sits between your lead sources and your CRM. It does the qualifying and chasing, so only sales-ready leads reach it.",
    },
  ] satisfies readonly FaqItemContent[],
} as const;
