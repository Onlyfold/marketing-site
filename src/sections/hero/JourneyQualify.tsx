import { Chip } from "@/components/ui/Chip";
import { journeyContent } from "./hero.content";

const { qualify } = journeyContent;

/** Qualify station body: a short WhatsApp exchange and the lead's verdict chips. */
export function JourneyQualify() {
  return (
    <>
      <div className="flex flex-col gap-1.5 rounded-lg bg-wa-wallpaper p-2.5 text-label/[18px] text-wa-ink">
        <div className="max-w-[85%] self-start rounded-md bg-white px-[9px] py-1.5 motion-safe:animate-rise">
          {qualify.incoming}
        </div>
        <div className="max-w-[85%] self-end rounded-md bg-wa-bubble-out px-[9px] py-1.5 [animation-delay:350ms] motion-safe:animate-rise">
          {qualify.outgoing}
        </div>
      </div>
      <div className="flex gap-1.5 [animation-delay:900ms] motion-safe:animate-rise">
        {qualify.chips.map((chip) => (
          <Chip
            key={chip.label}
            variant={chip.variant}
            className={chip.variant === "hot" ? "bg-amber/14 text-amber" : ""}
          >
            {chip.label}
          </Chip>
        ))}
      </div>
    </>
  );
}
