/** How a timeline row reads: neutral, or the moment the lead starts slipping away. */
export type TimelineTone = "neutral" | "bad";

export interface TimelineRow {
  readonly time: string;
  readonly text: string;
  readonly tone?: TimelineTone;
}

export interface Stat {
  readonly value: string;
  readonly text: string;
}
