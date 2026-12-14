/** One benefit beside the compare panel. */
export interface Benefit {
  readonly title: string;
  readonly body: string;
  /** 24×24 stroked path for the icon tile. */
  readonly icon: string;
}

/** An event Meta receives: a plain form fill, or a buying signal. */
export interface MetaEvent {
  readonly label: string;
  readonly detail: string;
  readonly tone: "plain" | "signal";
}

/** What the panel shows in one mode of the toggle. */
export interface CompareMode {
  /** Toggle button label. */
  readonly label: string;
  readonly events: readonly MetaEvent[];
  /** Indexes (0–11) of the people in the grid who are buyers. */
  readonly buyers: readonly number[];
  readonly verdict: string;
}
