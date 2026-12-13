import { siteConfig } from "@/config/site";
import type { Stat, TimelineRow } from "./why-speed.types";

export const whySpeedContent = {
  heading: {
    eyebrow: "Why speed wins",
    title: "Your ad buys the click. Speed wins the sale.",
    description: "Same lead. Same night. Two different endings.",
  },
  race: {
    slowName: "Your team",
    fastName: "Onlyfold AI",
    /** The team's wait at each animation step 0-7 (the bar crawls toward 14 hrs). */
    slowLabels: [
      "0 min",
      "8 min",
      "13 min",
      "4 hrs",
      "9 hrs",
      "14 hrs",
      "14 hrs",
      "14 hrs",
    ],
    /** Before the AI's first reply lands, and after. */
    fastPending: "…",
    fastDone: "3 sec",
    slowPending: "…",
  },
  without: {
    title: "Without Onlyfold",
    badge: "First reply: 14 hours",
    rows: [
      {
        time: "Tue 9:02 PM",
        text: "Rohan taps your ad and messages “price?”",
      },
      {
        time: "Tue 9:10 PM",
        text: "He messages two other travel agents.",
        tone: "bad",
      },
      {
        time: "Tue 9:15 PM",
        text: "A competitor replies first and sends a quote.",
        tone: "bad",
      },
      {
        time: "Wed 11:30 AM",
        text: "Your rep replies. “Already booked, thanks.”",
        tone: "bad",
      },
    ] satisfies readonly TimelineRow[],
    outcome: "Lead lost. Ad money spent anyway.",
    /** Phones: both endings side by side, so each line is cut to fit half the screen. */
    compact: {
      title: "Your team",
      rows: [
        { time: "9:02 PM", text: "Rohan asks “price?”" },
        { time: "9:10 PM", text: "Asks two rival agents", tone: "bad" },
        { time: "9:15 PM", text: "A rival quotes first", tone: "bad" },
        { time: "Wed 11:30 AM", text: "“Already booked”", tone: "bad" },
      ] satisfies readonly TimelineRow[],
      outcome: "Lead lost",
    },
  },
  withOnlyfold: {
    title: "With Onlyfold AI",
    badge: "First reply: 3 seconds",
    rows: [
      {
        time: "Tue 9:02 PM",
        text: "Rohan messages. Onlyfold AI replies in 3 seconds.",
      },
      { time: "Tue 9:04 PM", text: "Budget, dates and group size confirmed." },
      { time: "Tue 9:06 PM", text: "Neha gets the hot lead with a summary." },
      {
        time: "Tue 9:30 PM",
        text: "Neha calls. Dates blocked, payment link sent.",
      },
    ] satisfies readonly TimelineRow[],
    outcome: "Booked: Goa, 4 nights, ₹48,000.",
    compact: {
      title: "Onlyfold AI",
      rows: [
        { time: "9:02 PM", text: "Replied in 3 seconds" },
        { time: "9:04 PM", text: "Budget and dates confirmed" },
        { time: "9:06 PM", text: "Neha gets the hot lead" },
        { time: "9:30 PM", text: "Payment link sent" },
      ] satisfies readonly TimelineRow[],
      outcome: "Booked: ₹48,000",
    },
  },
  /*
   * Study sources (kept here, not on the page):
   *   7x  - Harvard Business Review, "The Short Life of Online Sales Leads", 2011
   *   21x - InsideSales.com / MIT Lead Response Management study
   *   40% - Chili Piper, 2026 Web Conversion Benchmark
   */
  stats: [
    {
      value: "7×",
      text: "more likely to qualify a lead when you reply within the hour.",
    },
    {
      value: "21×",
      text: "more likely to qualify when you reply in 5 minutes, not 30.",
    },
    { value: "40%", text: "of meetings are booked after office hours." },
  ] satisfies readonly Stat[],
  cta: {
    title: "How many leads reach you after 7 PM?",
    description:
      "Share last month's numbers. We'll show what instant replies are worth.",
    label: "Get my leak report",
    href: siteConfig.links.demo,
  },
} as const;
