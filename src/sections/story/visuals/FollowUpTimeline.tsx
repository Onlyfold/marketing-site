import { CheckIcon } from "@/components/icons/CheckIcon";
import { cn } from "@/lib/cn";
import { StoryChip } from "../StoryChip";
import { storyTone } from "../story-tone";
import { followUpContent } from "../story.content";
import type { TimelineState } from "../story.types";

const DOT: Record<TimelineState, string> = {
  done: storyTone.accentFill,
  now: cn("ring-2 ring-inset", storyTone.card, storyTone.accentRing),
  next: cn("ring-2 ring-inset", storyTone.card, storyTone.trackRing),
};

/** Beat 4: the follow-up sequence for Rohan, ending in a closed deal. */
export function FollowUpTimeline() {
  const { name, closed, steps } = followUpContent;

  return (
    <div
      className={cn(
        "w-full max-w-[360px] rounded-card p-6 shadow-float ring-1 ring-inset",
        storyTone.card,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className={cn("text-lg/6 font-medium", storyTone.text)}>
          {name}
        </div>
        <span data-story-closed className="inline-flex">
          <StoryChip status={closed} />
        </span>
      </div>
      <ol
        className={cn(
          "relative mt-4 grid gap-4 before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-0.5 before:content-['']",
          storyTone.ruleBefore,
        )}
      >
        {steps.map((step) => (
          <li
            key={step.title}
            data-story-step
            className="relative grid grid-cols-[24px_1fr_auto] items-start gap-3"
          >
            <span
              className={cn(
                "relative grid size-6 place-items-center rounded-pill",
                DOT[step.state],
              )}
            >
              {step.state === "done" && <CheckIcon className="size-3" />}
              {step.state === "now" && (
                <span
                  className={cn("size-2 rounded-pill", storyTone.accentBg)}
                />
              )}
            </span>
            <div>
              <div className={cn("text-sm/[18px] font-medium", storyTone.text)}>
                {step.title}
              </div>
              <div className={cn("text-xs/4", storyTone.muted)}>
                {step.when}
              </div>
            </div>
            <StoryChip status={step.status} />
          </li>
        ))}
      </ol>
    </div>
  );
}
