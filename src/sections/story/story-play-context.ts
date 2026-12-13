import { createContext } from "react";
import type { StoryStep } from "./story.types";

export interface StoryPlay {
  /** The stage is pinned (wide screen, motion allowed): the visuals animate. */
  readonly animated: boolean;
  /** The beat on screen whose visual should be playing, or none while offscreen. */
  readonly play: StoryStep | null;
}

/** Provided by StoryScroller; the default is the stacked, finished story. */
export const StoryPlayContext = createContext<StoryPlay>({
  animated: false,
  play: null,
});
