import { CheckIcon } from "@/components/icons/CheckIcon";
import { cn } from "@/lib/cn";
import { storyTone } from "./story-tone";
import type { StoryBeatContent } from "./story.types";

interface StoryBeatProps {
  readonly beat: StoryBeatContent;
  /** Zero-based position in the story. */
  readonly index: number;
  readonly total: number;
  readonly className?: string;
}

/** One step of the story: progress, number and time, h3, body and the outcome pill. */
export function StoryBeat({ beat, index, total, className }: StoryBeatProps) {
  return (
    <article
      data-story-beat
      className={cn("flex max-w-[440px] flex-col items-start gap-4", className)}
    >
      <div aria-hidden="true" className="mb-2 flex gap-1.5">
        {Array.from({ length: total }, (_, step) => (
          <span
            key={step}
            className={cn(
              "h-[3px] w-6 rounded-pill",
              step <= index ? storyTone.accentBg : storyTone.track,
            )}
          />
        ))}
      </div>
      <div className="flex items-center gap-3">
        <span
          className={cn(
            "grid size-6 place-items-center rounded-pill text-xs/none font-semibold",
            storyTone.accentFill,
          )}
        >
          {index + 1}
        </span>
        <span className={cn("text-[13px]/[18px] font-medium", storyTone.muted)}>
          {beat.time}
        </span>
      </div>
      <h3
        className={cn(
          "text-beat font-medium tracking-beat text-balance below-md:text-beat-sm",
          storyTone.text,
        )}
      >
        {beat.title}
      </h3>
      <p className={cn("text-body", storyTone.body)}>{beat.body}</p>
      <p
        className={cn(
          "inline-flex items-center gap-2 rounded-pill py-1.5 pr-3 pl-2 text-[13px]/[18px] font-medium",
          storyTone.accentSoft,
        )}
      >
        <CheckIcon className="size-3.5 flex-none" />
        {beat.outcome}
      </p>
    </article>
  );
}
