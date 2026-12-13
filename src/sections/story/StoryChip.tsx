import { Chip, type ChipVariant } from "@/components/ui/Chip";
import type { StoryStatus } from "./story.types";

/** Day overrides for the variants whose colours differ by ground; `Chip`'s own `tone` is fixed at render. */
const DAY: Record<ChipVariant, string> = {
  accent:
    "in-data-[story-tone=day]:bg-green/12 in-data-[story-tone=day]:text-green-deep",
  neutral:
    "in-data-[story-tone=day]:bg-paper in-data-[story-tone=day]:text-forest/68",
  hot: "",
  amber: "",
  done: "",
  industry: "",
};

/** A status chip inside the story stage: night colours that turn day with the scrub. */
export function StoryChip({ status }: { readonly status: StoryStatus }) {
  return (
    <Chip variant={status.variant} className={DAY[status.variant]}>
      {status.label}
    </Chip>
  );
}
