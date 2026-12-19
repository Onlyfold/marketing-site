import type { ImageAsset } from "@/types/content";
import type {
  ChatMessage,
  FollowUpStep,
  LeadField,
  LeadSource,
  StoryBeatContent,
  StoryStatus,
} from "./story.types";

const leadName = "Rohan Mehta";
const leadInitials = "RM";

export const storyContent = {
  heading: "How it works · Meet Rohan",
  beats: [
    {
      id: "capture",
      step: 1,
      tone: "night",
      time: "Tue, 9:02 PM",
      title: "9 PM. Rohan taps your ad.",
      body: "Every lead, from every source, gets a WhatsApp reply in seconds.",
      outcome: "Replied in 3 seconds.",
    },
    {
      id: "qualify",
      step: 2,
      tone: "night",
      time: "Tue, 9:04 PM",
      title: "Qualified like your best rep would.",
      body: "Budget, dates, group size. In English, Hindi or Hinglish.",
      outcome: "Qualified in 2 minutes.",
    },
    {
      id: "alert",
      step: 3,
      tone: "night",
      time: "Tue, 9:06 PM",
      title: "Your rep gets buyers, not noise.",
      body: "A hot-lead alert with a summary and the best time to call.",
      outcome: "Called back by 9:30 PM.",
    },
    {
      id: "followup",
      step: 4,
      tone: "day",
      time: "Tue, 9:32 PM",
      title: "Paid before he puts his phone down.",
      body: "Itinerary, a nudge, Neha’s call, the payment link. All in 30 minutes.",
      outcome: "Booked: Goa, 4 nights, ₹48,000.",
    },
  ] satisfies readonly StoryBeatContent[],
} as const;

/** Onlyfold AI's mark, on the rep's notification. */
export const storyMark = {
  src: "/images/brand/onlyfold-mark-sage.svg",
  alt: "",
  width: 202,
  height: 202,
} as const satisfies ImageAsset;

/** Beat 1: every source feeds Rohan's record, which fills itself in. */
export const captureContent = {
  sources: [
    {
      label: "Instagram",
      icon: {
        src: "/images/lead-sources/instagram.png",
        alt: "",
        width: 28,
        height: 28,
      },
    },
    {
      label: "Facebook",
      icon: {
        src: "/images/lead-sources/facebook.svg",
        alt: "",
        width: 28,
        height: 28,
      },
    },
    {
      label: "Google",
      icon: {
        src: "/images/lead-sources/google.svg",
        alt: "",
        width: 28,
        height: 28,
      },
    },
    { label: "Website", mark: "website" },
    {
      label: "JustDial",
      icon: {
        src: "/images/lead-sources/justdial.png",
        alt: "",
        width: 30,
        height: 24,
      },
    },
    { label: "Missed call", mark: "phone" },
  ] satisfies readonly LeadSource[],
  lead: {
    initials: leadInitials,
    name: leadName,
    source: "Instagram ad · Goa Winter",
    status: { variant: "amber", label: "Hot" } satisfies StoryStatus,
    pending: "Asking…",
    fields: [
      { label: "Budget", value: "₹45–50K" },
      { label: "Travellers", value: "4 adults" },
      { label: "Dates", value: "24–28 Jan" },
      { label: "Language", value: "Hinglish" },
    ] satisfies readonly LeadField[],
    sync: { label: "Synced to CRM", time: "9:04 PM" },
  },
} as const;

/** Beat 2: the WhatsApp chat in which Onlyfold AI qualifies Rohan. */
export const chatContent = {
  business: "Sunset Holidays",
  businessInitials: "SH",
  status: "Business account",
  messages: [
    { from: "in", text: "Hi, I saw your Goa package on Instagram" },
    { from: "out", text: "Hi Rohan! How many people, and which month?" },
    { from: "in", text: "4 log, January end. Budget around 50k" },
    {
      from: "out",
      text: "4 nights, North Goa, ₹48,000 for 4. Block 24–28 Jan?",
    },
    { from: "in", text: "Haan, block kar do 👍" },
  ] satisfies readonly ChatMessage[],
  chips: [
    { variant: "heat", label: "Hot lead" },
    { variant: "done", label: "Qualified" },
  ] satisfies readonly StoryStatus[],
} as const;

/** Beat 3: the rep's lock screen and the one notification on it. */
export const alertContent = {
  date: "Tuesday 14 January",
  clock: "9:06",
  app: "Onlyfold AI",
  received: "now",
  title: `Hot lead: ${leadName}`,
  summary:
    "Goa for 4, 24–28 Jan. Budget ₹50,000. Ready to book. Call by 9:30 PM.",
  actions: { call: "Call now", calling: "Calling Rohan…", chat: "Open chat" },
  note: "Only hot leads reach Neha",
} as const;

/** Beat 4: the follow-ups, every one done, ending booked. */
export const followUpContent = {
  initials: leadInitials,
  name: leadName,
  label: "Follow-up",
  steps: [
    {
      title: "Itinerary + brochure sent",
      when: "Tue · 9:05 PM",
      status: "Read",
    },
    {
      title: "Nudge: “Your dates are still free”",
      when: "Tue · 9:15 PM",
      status: "Replied",
    },
    {
      title: "Neha called Rohan back",
      when: "Tue · 9:28 PM",
      status: "Done",
    },
    { title: "Payment link sent", when: "Tue · 9:31 PM", status: "Paid" },
  ] satisfies readonly FollowUpStep[],
  booked: { label: "Booked", deal: "Goa · 4 nights · ₹48,000" },
} as const;
