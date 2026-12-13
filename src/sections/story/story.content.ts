import type { ImageAsset } from "@/types/content";
import type {
  ChatMessage,
  StoryBeatContent,
  StoryStatus,
  TimelineStep,
} from "./story.types";

const leadName = "Rohan Mehta";

export const storyContent = {
  heading: {
    eyebrow: "HOW IT WORKS",
    title: "One lead. Followed all the way to closed.",
    description:
      "Meet Rohan. He saw your ad at 9 PM on a Tuesday. Here is what happens next.",
  },
  beats: [
    {
      id: "capture",
      time: "Tue, 9:02 PM",
      title: "Rohan clicks your Instagram ad.",
      body: "Leads from Meta, Google, your site, JustDial and missed calls land in one list.",
      outcome: "Replied on WhatsApp in 3 seconds.",
    },
    {
      id: "qualify",
      time: "Tue, 9:04 PM",
      title: "Onlyfold AI asks what your rep would.",
      body: "Budget, dates, group size. In English, Hindi or Hinglish. It knows your offer and your FAQs.",
      outcome: "Qualified before anyone picks up a phone.",
    },
    {
      id: "alert",
      time: "Tue, 9:06 PM",
      title: "Your rep gets the hot lead.",
      body: "A summary lands on their WhatsApp: what Rohan wants, his budget, and when to call.",
      outcome: "No serious buyer waits till morning.",
    },
    {
      id: "followup",
      time: "Wed → Fri",
      title: "Followed up until he says yes.",
      body: "Reminders go out on WhatsApp. Your rep gets a call date and a nudge. Nothing slips.",
      outcome: "Booked: Goa, 4 nights, ₹48,000.",
    },
  ] satisfies readonly StoryBeatContent[],
} as const;

/** Mark shown in the phone avatar and on the rep's notification. */
export const storyMark = {
  src: "/images/brand/onlyfold-mark-sage.svg",
  alt: "",
  width: 202,
  height: 202,
} as const satisfies ImageAsset;

/** Beat 1: every source feeds one CRM record. */
export const sourcesContent = {
  sources: [
    {
      label: "Instagram",
      icon: {
        src: "/images/lead-sources/instagram.png",
        alt: "",
        width: 18,
        height: 18,
      },
    },
    {
      label: "Facebook",
      icon: {
        src: "/images/lead-sources/facebook.svg",
        alt: "",
        width: 18,
        height: 18,
      },
    },
    {
      label: "Google",
      icon: {
        src: "/images/lead-sources/google.svg",
        alt: "",
        width: 18,
        height: 18,
      },
    },
    {
      label: "Website",
      icon: {
        src: "/images/lead-sources/website.svg",
        alt: "",
        width: 18,
        height: 18,
      },
    },
    {
      label: "JustDial",
      icon: {
        src: "/images/lead-sources/justdial.png",
        alt: "",
        width: 18,
        height: 18,
      },
    },
    {
      label: "Missed call",
      icon: {
        src: "/images/lead-sources/phone-call.svg",
        alt: "",
        width: 18,
        height: 18,
      },
    },
  ] satisfies readonly { label: string; icon: ImageAsset }[],
  lead: {
    initials: "RM",
    name: leadName,
    source: "Instagram ad · Goa Winter",
    status: { variant: "accent", label: "New" } satisfies StoryStatus,
    fields: ["Budget", "Travellers", "Dates", "Language"],
    pending: "Asking…",
    sync: { variant: "neutral", label: "Synced to CRM" } satisfies StoryStatus,
  },
} as const;

/** Beat 2: the WhatsApp chat in which Onlyfold AI qualifies Rohan. */
export const chatContent = {
  business: "Sunset Holidays",
  status: "Business account · replies instantly",
  messages: [
    {
      from: "in",
      text: "Hi, I saw your Goa package on Instagram",
      time: "9:02 PM",
    },
    {
      from: "out",
      text: "Hi Rohan! Happy to help 👋 How many people are travelling, and which month?",
      time: "9:02 PM",
    },
    {
      from: "in",
      text: "4 log, January end. Budget around 50k",
      time: "9:03 PM",
    },
    {
      from: "out",
      text: "Perfect. 4 nights, North Goa, from ₹48,000 for 4. Want me to block 24–28 Jan?",
      time: "9:04 PM",
    },
  ] satisfies readonly ChatMessage[],
  ticks: "✓✓",
  quickReplies: ["Yes, block it", "Show hotels", "Talk to someone"],
  composer: "Message",
  lead: {
    initials: "RM",
    name: leadName,
    chips: [
      { variant: "hot", label: "Hot" },
      { variant: "done", label: "Qualified" },
    ] satisfies readonly StoryStatus[],
  },
} as const;

/** Beat 3: the notification the rep receives. */
export const repAlertContent = {
  app: "Onlyfold AI · now",
  title: `Hot lead: ${leadName}`,
  want: "Wants Goa for 4, 24–28 Jan. Ready to book.",
  summary: [
    { label: "Budget", value: "₹50,000" },
    { label: "Best time to call", value: "Today, 9:30 PM" },
    { label: "Assigned to", value: "Neha" },
  ],
  actions: { primary: "Call now", secondary: "Open chat" },
} as const;

/** Beat 4: the follow-up sequence, ending closed. */
export const followUpContent = {
  name: leadName,
  closed: { variant: "done", label: "Closed · ₹48,000" } satisfies StoryStatus,
  steps: [
    {
      state: "done",
      title: "Brochure + itinerary sent",
      when: "Tue · 9:05 PM",
      status: { variant: "done", label: "Read" },
    },
    {
      state: "done",
      title: "WhatsApp nudge: “Dates still free”",
      when: "Wed · 10:00 AM",
      status: { variant: "done", label: "Replied" },
    },
    {
      state: "now",
      title: "Call Rohan back",
      when: "Thu · 6:30 PM · Neha",
      status: { variant: "accent", label: "Due today" },
    },
    {
      state: "next",
      title: "Payment link",
      when: "Fri · 11:00 AM",
      status: { variant: "neutral", label: "Scheduled" },
    },
  ] satisfies readonly TimelineStep[],
} as const;
