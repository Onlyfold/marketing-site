import type { ReactNode } from "react";
import { CheckIcon } from "@/components/icons/CheckIcon";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";
import type { ThemeName } from "@/types/links";
import type { StoryBeatContent, StoryStep } from "./story.types";

interface StoryBeatProps {
  readonly beat: StoryBeatContent;
  /** The section's h2, rendered once, above the first beat. */
  readonly heading?: string;
  /** The beat's decorative visual. */
  readonly visual: ReactNode;
}

const STEPS = [1, 2, 3, 4] as const satisfies readonly StoryStep[];

/*
 * Class lists per step are spelled out so Tailwind can see them. Stacked, each beat paints
 * its own ground; pinned (`story-pin:`), the beat's wrappers are `contents`, so its copy
 * and visual join the stage grid and show only while the stage's `data-beat` is theirs.
 */
const GROUND: Record<StoryStep, string> = {
  1: "bg-story-1",
  2: "bg-story-2",
  3: "bg-story-3",
  4: "bg-story-4",
};

/** The number disc's figure takes the ground colour (white disc at night, ink by day). */
const DISC_FIGURE: Record<StoryStep, string> = {
  1: "text-story-1",
  2: "text-story-2",
  3: "text-story-3",
  4: "text-story-4",
};

const ACCENT_SOFT: Record<StoryStep, string> = {
  1: "bg-sage/14",
  2: "bg-sage/14",
  3: "bg-sage/16",
  4: "bg-green/12",
};

/** Stacked from `lg` (reduced motion): a glow behind the visual, where the board has it. */
const GLOW: Record<StoryStep, string> = {
  1: "left-[calc(50%-170px)] bg-sage",
  2: "left-[calc(50%-152px)] bg-sage",
  3: "left-[calc(50%-232px)] bg-sage",
  4: "left-[calc(50%-200px)] bg-green",
};

const COPY_ON: Record<StoryStep, string> = {
  1: "story-pin:group-data-[beat=1]/story:translate-y-0 story-pin:group-data-[beat=1]/story:opacity-100",
  2: "story-pin:group-data-[beat=2]/story:translate-y-0 story-pin:group-data-[beat=2]/story:opacity-100",
  3: "story-pin:group-data-[beat=3]/story:translate-y-0 story-pin:group-data-[beat=3]/story:opacity-100",
  4: "story-pin:group-data-[beat=4]/story:translate-y-0 story-pin:group-data-[beat=4]/story:opacity-100",
};

const VISUAL_ON: Record<StoryStep, string> = {
  1: "story-pin:group-data-[beat=1]/story:visible story-pin:group-data-[beat=1]/story:translate-y-0 story-pin:group-data-[beat=1]/story:scale-100 story-pin:group-data-[beat=1]/story:opacity-100",
  2: "story-pin:group-data-[beat=2]/story:visible story-pin:group-data-[beat=2]/story:translate-y-0 story-pin:group-data-[beat=2]/story:scale-100 story-pin:group-data-[beat=2]/story:opacity-100",
  3: "story-pin:group-data-[beat=3]/story:visible story-pin:group-data-[beat=3]/story:translate-y-0 story-pin:group-data-[beat=3]/story:scale-100 story-pin:group-data-[beat=3]/story:opacity-100",
  4: "story-pin:group-data-[beat=4]/story:visible story-pin:group-data-[beat=4]/story:translate-y-0 story-pin:group-data-[beat=4]/story:scale-100 story-pin:group-data-[beat=4]/story:opacity-100",
};

const TONE: Record<
  ThemeName,
  {
    readonly text: string;
    readonly accent: string;
    readonly accentBg: string;
    readonly track: string;
    readonly disc: string;
  }
> = {
  night: {
    text: "text-white",
    accent: "text-sage",
    accentBg: "bg-sage",
    track: "bg-white/20",
    disc: "bg-white",
  },
  day: {
    text: "text-forest",
    accent: "text-green-deep",
    accentBg: "bg-green-deep",
    track: "bg-forest/20",
    disc: "bg-forest",
  },
};

/**
 * One beat: progress dots, number and time, h3, body, outcome pill, and its visual. Stacked
 * it is a full-width band on its own ground; pinned it is one layer of the stage. While its
 * visual plays, StoryScroller marks it `data-playing` (the `group/beat` CSS sequences key on it).
 */
export function StoryBeat({ beat, heading, visual }: StoryBeatProps) {
  const { step } = beat;
  const tone = TONE[beat.tone];

  return (
    <div
      data-story-beat={step}
      className={cn(
        "group/beat relative overflow-hidden px-5 pt-14 pb-16 lg:px-16 lg:py-24 story-pin:contents",
        GROUND[step],
        tone.text,
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-1/2 hidden size-[560px] -translate-y-1/2 rounded-pill opacity-16 blur-[75px] lg:block story-pin:hidden",
          GLOW[step],
        )}
      />

      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 gap-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-16 story-pin:contents">
        <div className="story-pin:contents">
          {heading && (
            // The h2 is the label's own 13/19 box (its default 24px line would push the dots down).
            <h2 className="mb-5 flex text-label/[19px] story-pin:col-start-1 story-pin:row-start-2 story-pin-phone:row-start-1 story-pin-phone:mb-4">
              <Eyebrow className="leading-[19px] transition-colors duration-450 story-pin:group-data-[ground=4]/story:text-green-deep">
                {heading}
              </Eyebrow>
            </h2>
          )}

          <div
            className={cn(
              "story-pin:col-start-1 story-pin:row-start-3 story-pin:translate-y-2.5 story-pin:self-start story-pin:opacity-0 story-pin:transition-[opacity,translate] story-pin:duration-400 story-pin-phone:row-start-2 story-pin-phone:mb-5",
              COPY_ON[step],
            )}
          >
            <div aria-hidden="true" className="flex gap-1.5">
              {STEPS.map((dot) => (
                <span
                  key={dot}
                  className={cn(
                    "h-1 rounded-sm",
                    dot === step ? "w-10" : "w-4",
                    dot <= step ? tone.accentBg : tone.track,
                  )}
                />
              ))}
            </div>
            <div className="mt-9 flex items-center gap-3 below-md:mt-7">
              <span
                className={cn(
                  "grid size-8 place-items-center rounded-pill text-sm font-semibold",
                  tone.disc,
                  DISC_FIGURE[step],
                )}
              >
                {step}
              </span>
              <span
                className={cn(
                  "rounded-pill px-3 py-1.5 text-sm font-medium",
                  tone.accent,
                  ACCENT_SOFT[step],
                )}
              >
                {beat.time}
              </span>
            </div>
            <h3 className="mt-5 text-beat font-medium tracking-beat text-balance below-md:text-beat-sm">
              {beat.title}
            </h3>
            {/* Dropped on short phones, where the room goes to the visual. */}
            <p className="mt-4 max-w-[460px] text-body-lg leading-[27px] opacity-80 below-md:text-body below-md:leading-6 story-pin-phone:[@media(height<46rem)]:hidden">
              {beat.body}
            </p>
            <p
              className={cn(
                "mt-6 inline-flex items-center gap-2 rounded-pill px-4 py-2.5 text-[15px] font-semibold",
                tone.accent,
                ACCENT_SOFT[step],
              )}
            >
              <CheckIcon className="size-4 flex-none" />
              {beat.outcome}
            </p>
          </div>
        </div>

        <div
          data-story-visual
          aria-hidden="true"
          className={cn(
            "flex items-center justify-center lg:h-[600px] story-pin:invisible story-pin:col-start-2 story-pin:row-span-4 story-pin:row-start-1 story-pin:h-[calc(600px*var(--story-fit,1))] story-pin:translate-y-[18px] story-pin:scale-[0.97] story-pin:opacity-0 story-pin:transition-[opacity,translate,scale,visibility] story-pin:duration-500 story-pin-phone:col-start-1 story-pin-phone:row-span-1 story-pin-phone:row-start-3 story-pin-phone:h-full story-pin-phone:min-h-0 story-pin-phone:items-center-safe story-pin-phone:data-cropped:overflow-clip story-pin-phone:data-cropped:mask-fade-bottom",
            VISUAL_ON[step],
          )}
        >
          <div className="flex w-full justify-center story-pin:w-auto story-pin:[zoom:var(--story-fit,1)]">
            {visual}
          </div>
        </div>
      </div>
    </div>
  );
}
