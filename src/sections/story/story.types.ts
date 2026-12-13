import type { ChipVariant } from "@/components/ui/Chip";

export type StoryBeatId = "capture" | "qualify" | "alert" | "followup";

/** One step of the "Meet Rohan" story. */
export interface StoryBeatContent {
  readonly id: StoryBeatId;
  readonly time: string;
  readonly title: string;
  readonly body: string;
  /** The business result, shown as a sage tick-line pill. */
  readonly outcome: string;
}

export interface StoryStatus {
  readonly variant: ChipVariant;
  readonly label: string;
}

export interface ChatMessage {
  /** `in` comes from the lead, `out` from Onlyfold AI. */
  readonly from: "in" | "out";
  readonly text: string;
  readonly time: string;
}

export type TimelineState = "done" | "now" | "next";

export interface TimelineStep {
  readonly state: TimelineState;
  readonly title: string;
  readonly when: string;
  readonly status: StoryStatus;
}
