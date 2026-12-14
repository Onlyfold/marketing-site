import type { ChipVariant } from "@/components/ui/Chip";
import type { ImageAsset } from "@/types/content";
import type { ThemeName } from "@/types/links";

/** A beat's place in the story; the pinned stage and its grounds are keyed by it. */
export type StoryStep = 1 | 2 | 3 | 4;

export type StoryBeatId = "capture" | "qualify" | "alert" | "followup";

/** One step of the "Meet Rohan" story. */
export interface StoryBeatContent {
  readonly id: StoryBeatId;
  readonly step: StoryStep;
  /** Night beats sit on the forest steps; the last beat is day. */
  readonly tone: ThemeName;
  readonly time: string;
  readonly title: string;
  readonly body: string;
  /** The business result, shown as an accent tick pill. */
  readonly outcome: string;
}

export interface StoryStatus {
  readonly variant: ChipVariant;
  readonly label: string;
}

/** A lead source tile: a brand image, or one of the two marks drawn inline. */
export type LeadSource =
  | { readonly label: string; readonly icon: ImageAsset }
  | { readonly label: string; readonly mark: "website" | "phone" };

export interface LeadField {
  readonly label: string;
  readonly value: string;
}

export interface ChatMessage {
  /** `in` comes from the lead, `out` from Onlyfold AI. */
  readonly from: "in" | "out";
  readonly text: string;
}

export interface FollowUpStep {
  readonly title: string;
  readonly when: string;
  readonly status: string;
}
