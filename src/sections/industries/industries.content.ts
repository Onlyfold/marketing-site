import { siteConfig } from "@/config/site";
import type {
  ChatLabels,
  Industry,
  NotListedContent,
} from "./industries.types";

export const industriesContent = {
  eyebrow: "Industries",
  title: "Built for teams that sell on WhatsApp.",
  description: "Pick yours. See the first two minutes.",
  /** Accessible name of the card group. */
  pickerLabel: "Choose an industry",
  notListed: {
    text: "Not listed? If your buyers message you, it works for you.",
    cta: {
      label: "Book a demo",
      arrow: "→",
      href: siteConfig.links.demo,
    },
  },
  chat: {
    status: "Replies instantly · Onlyfold AI",
    read: "✓✓",
    transcript: {
      asked: "Customer",
      replied: "Onlyfold AI",
      outcome: "Outcome",
    },
  },
  industries: [
    {
      name: "Tour & Travel",
      moment: "11 PM Goa enquiry, qualified before morning.",
      icon: "M3 12l18-8-6 17-3-7-9-2z",
      business: "Sunset Holidays",
      initials: "SH",
      question: "Manali trip for 2 in Feb, kitna hoga?",
      answer: "6 nights from ₹38,000 for two. Which dates work for you?",
      outcome: "Hot lead · sent to Neha",
      askedAt: "11:02 PM",
      answeredAt: "11:02 PM",
    },
    {
      name: "Real Estate",
      moment: "Facebook lead to Saturday site visit.",
      icon: "M3 11l9-7 9 7v9H15v-6H9v6H3z",
      business: "Skyline Homes",
      initials: "SK",
      question: "2BHK in Whitefield under 90L?",
      answer: "Three projects fit. Visit Saturday 11 AM or Sunday 4 PM?",
      outcome: "Site visit booked",
      askedAt: "8:14 PM",
      answeredAt: "8:14 PM",
    },
    {
      name: "Coaching & EdTech",
      moment: "NEET parent books a demo class.",
      icon: "M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5",
      business: "Apex Academy",
      initials: "AA",
      question: "NEET 2027 batch ki fees kya hai?",
      answer:
        "₹1.2L for the year, EMI available. Free demo class tomorrow at 5?",
      outcome: "Demo class booked",
      askedAt: "9:40 PM",
      answeredAt: "9:40 PM",
    },
    {
      name: "Fintech",
      moment: "Loan lead pre-checked before the call.",
      icon: "M7 4h10M7 8h10M7 4c6 0 6 8 0 8l7 8",
      business: "Kred Finance",
      initials: "KF",
      question: "Need a 5L personal loan",
      answer:
        "Happy to help. Salaried or self-employed, and roughly what monthly income?",
      outcome: "Eligible · call at 6 PM",
      askedAt: "7:21 PM",
      answeredAt: "7:21 PM",
    },
    {
      name: "Healthcare",
      moment: "Consult booked while the clinic sleeps.",
      icon: "M3 12h4l2-4 3 8 2-4h7",
      business: "CarePlus Clinic",
      initials: "CP",
      question: "Knee pain for 2 weeks. Ortho available?",
      answer: "Dr. Rao has 10:30 AM tomorrow. Shall I book it for you?",
      outcome: "Appointment booked",
      askedAt: "10:52 PM",
      answeredAt: "10:52 PM",
    },
    {
      name: "B2B Services",
      moment: "Enquiry routed to the right rep.",
      icon: "M3 8h18v11H3zM8 8V5h8v3",
      business: "LedgerPro",
      initials: "LP",
      question: "Need GST filing for 3 entities",
      answer: "Got it. Monthly or quarterly? I will set up a call with Arjun.",
      outcome: "Assigned to Arjun",
      askedAt: "4:05 PM",
      answeredAt: "4:05 PM",
    },
    {
      name: "Consulting",
      moment: "Website visitor to discovery call.",
      icon: "M4 5h16v11H9l-5 4z",
      business: "Northstar Advisory",
      initials: "NA",
      question: "Do you help D2C brands with pricing?",
      answer: "Yes. Two quick questions, then I will book your discovery call.",
      outcome: "Discovery call booked",
      askedAt: "1:30 PM",
      answeredAt: "1:30 PM",
    },
    {
      name: "Events & Ticketing",
      moment: "Group passes sold over chat.",
      icon: "M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM14 7v10",
      business: "Epic Tickets",
      initials: "ET",
      question: "6 passes for Saturday?",
      answer: "6 GA passes, ₹9,000. Here is your payment link.",
      outcome: "Paid · ₹9,000",
      askedAt: "6:48 PM",
      answeredAt: "6:48 PM",
    },
  ],
} as const satisfies {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly pickerLabel: string;
  readonly notListed: NotListedContent;
  readonly chat: ChatLabels;
  readonly industries: readonly Industry[];
};
