/*
 * Colours that follow the story's ground. Night by default; once the pinned scrub
 * passes into morning, StoryScroller sets `data-story-tone="day"` on the stage and
 * the `in-data-[story-tone=day]:` half takes over. Stacked (un-pinned) stays night.
 */
export const storyTone = {
  text: "text-white in-data-[story-tone=day]:text-forest",
  body: "text-white/85 in-data-[story-tone=day]:text-forest/80",
  muted: "text-white/62 in-data-[story-tone=day]:text-forest/68",
  card: "bg-forest-panel ring-white/12 in-data-[story-tone=day]:bg-white in-data-[story-tone=day]:ring-forest/12",
  sunken: "bg-forest-sunken in-data-[story-tone=day]:bg-paper",
  rule: "bg-white/12 in-data-[story-tone=day]:bg-forest/12",
  ruleBefore: "before:bg-white/12 in-data-[story-tone=day]:before:bg-forest/12",
  accentSoft:
    "bg-sage/14 text-sage in-data-[story-tone=day]:bg-green/12 in-data-[story-tone=day]:text-green-deep",
  accentBg: "bg-sage in-data-[story-tone=day]:bg-green-deep",
  accentFill:
    "bg-sage text-ink in-data-[story-tone=day]:bg-green-deep in-data-[story-tone=day]:text-white",
  accentRing: "ring-sage in-data-[story-tone=day]:ring-green-deep",
  track: "bg-white/28 in-data-[story-tone=day]:bg-forest/30",
  trackRing: "ring-white/28 in-data-[story-tone=day]:ring-forest/30",
  action:
    "bg-white text-forest in-data-[story-tone=day]:bg-forest in-data-[story-tone=day]:text-white",
  actionOutline:
    "text-white ring-white/28 in-data-[story-tone=day]:text-forest in-data-[story-tone=day]:ring-forest/30",
} as const;
