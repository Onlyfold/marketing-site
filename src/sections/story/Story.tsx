import type { ComponentType } from "react";
import { Section } from "@/components/ui/Section";
import { StoryBeat } from "./StoryBeat";
import { StoryScroller } from "./StoryScroller";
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
 * "Meet Rohan": one lead followed from ad tap to booked, in four beats. With motion allowed
 * one stage pins and steps through the beats (copy beside the visual on wide screens, above
 * it on narrow ones); otherwise the beats stack, each on its own ground.
 */
export function Story() {
  const { heading, beats } = storyContent;

  return (
    <Section
      id="story"
      theme="night"
      className="relative overflow-x-clip bg-ink"
    >
      <StoryScroller>
        {/* Pinned: copy left (h2, then the beats' copy in one cell), visuals right. Narrow:
            h2, copy, then the visuals filling the rest of the screen below the header. */}
        <div className="story-pin:mx-auto story-pin:grid story-pin:w-full story-pin:max-w-[1328px] story-pin:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] story-pin:grid-rows-[1fr_auto_auto_1fr] story-pin:gap-x-16 story-pin:px-16 story-pin-phone:h-full story-pin-phone:max-w-[640px] story-pin-phone:grid-cols-1 story-pin-phone:grid-rows-[auto_auto_minmax(0,1fr)] story-pin-phone:gap-x-0 story-pin-phone:px-5 story-pin-phone:pt-[84px] story-pin-phone:pb-5">
          {beats.map((beat) => {
            const Visual = VISUALS[beat.id];
            return (
              <StoryBeat
                key={beat.id}
                beat={beat}
                heading={beat.step === 1 ? heading : undefined}
                visual={<Visual />}
              />
            );
          })}
        </div>
      </StoryScroller>
    </Section>
  );
}
