import { createContext } from "react";
import type { StoryStep } from "./story.types";

export interface StoryPlay {
  /** Motion is allowed (and scripts run): the visuals animate rather than rest finished. */
  readonly animated: boolean;
  /** Beats whose visual is on screen and playing: pinned, the beat on stage; stacked, those in view. */
  readonly playing: readonly StoryStep[];
}

/** Provided by StoryScroller; the default (server, no JS) is the finished story. */
export const StoryPlayContext = createContext<StoryPlay>({
  animated: false,
  playing: [],
});
