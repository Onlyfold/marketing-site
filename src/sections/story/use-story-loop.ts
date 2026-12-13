import { useContext, useEffect, useState } from "react";
import { StoryPlayContext } from "./story-play-context";
import type { StoryStep } from "./story.types";

interface Loop {
  readonly ticks: number;
  readonly intervalMs: number;
}

/**
 * The tick of beat `step`'s loop: `null` (finished state) unless the story is pinned; from
 * 0 each time the beat comes on screen, frozen while it is off.
 */
export function useStoryLoop(
  step: StoryStep,
  { ticks, intervalMs }: Loop,
): number | null {
  const { animated, play } = useContext(StoryPlayContext);
  const running = animated && play === step;
  const [tick, setTick] = useState(0);
  const [wasRunning, setWasRunning] = useState(running);

  // Restart from the top whenever the beat comes back on screen.
  if (running !== wasRunning) {
    setWasRunning(running);
    if (running) setTick(0);
  }

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(
      () => setTick((current) => (current + 1) % ticks),
      intervalMs,
    );
    return () => clearInterval(timer);
  }, [running, ticks, intervalMs]);

  return animated ? tick : null;
}
