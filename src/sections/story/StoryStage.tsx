import { Fragment, type ComponentType } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { StoryBeat } from "./StoryBeat";
import { storyContent } from "./story.content";
import type { StoryBeatId } from "./story.types";
import { FollowUpTimeline } from "./visuals/FollowUpTimeline";
import { QualifyChat } from "./visuals/QualifyChat";
import { RepAlert } from "./visuals/RepAlert";
import { SourcesToInbox } from "./visuals/SourcesToInbox";

const VISUALS: Record<StoryBeatId, ComponentType> = {
  capture: SourcesToInbox,
  qualify: QualifyChat,
  alert: RepAlert,
  followup: FollowUpTimeline,
};

/**
 * Beats and their visuals in reading order (text, then visual). Stacked by default, as
 * two-column rows from `lg`; when pinned (`story-pin:`) every beat shares the left cell
 * and every visual the right one, and all but the first start transparent for
 * StoryScroller (beats by opacity only, so assistive tech still reads them).
 */
export function StoryStage() {
  const { beats } = storyContent;

  return (
    <Container className="grid max-w-[1200px] grid-cols-1 gap-y-16 px-5 md:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-x-16 lg:gap-y-24">
      {/* Pinned only: one glow behind the visuals as they swap. */}
      <div
        aria-hidden="true"
        className="hidden h-[560px] rounded-card-lg bg-gradient-story-stage story-pin:col-start-2 story-pin:row-start-1 story-pin:block"
      />

      {beats.map((beat, index) => {
        const Visual = VISUALS[beat.id];
        const later = index > 0;

        return (
          <Fragment key={beat.id}>
            <StoryBeat
              beat={beat}
              index={index}
              total={beats.length}
              className={cn(
                "story-pin:col-start-1 story-pin:row-start-1",
                later && "mt-16 lg:mt-0",
                // Opacity only: hidden beats stay in the accessibility tree.
                later && "story-pin:opacity-0",
              )}
            />
            <div
              data-story-visual
              aria-hidden="true"
              className={cn(
                "grid min-h-[560px] place-items-center rounded-card-lg bg-gradient-story-stage below-md:min-h-[420px] story-pin:col-start-2 story-pin:row-start-1 story-pin:bg-none",
                later && "story-pin:invisible story-pin:opacity-0",
              )}
            >
              <Visual />
            </div>
          </Fragment>
        );
      })}
    </Container>
  );
}
