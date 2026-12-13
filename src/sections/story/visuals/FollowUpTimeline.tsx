import { CheckIcon } from "@/components/icons/CheckIcon";
import { Chip } from "@/components/ui/Chip";
import { followUpContent } from "../story.content";

const { initials, name, label, steps, booked } = followUpContent;

/** Board stagger: the steps tick in 0.4s apart, the booking lands last. */
const stepDelay = (index: number) => ({
  animationDelay: `${0.2 + index * 0.4}s`,
});

/** Beat 4: every follow-up done, ending booked. Ticks in step by step while beat 4 plays. */
export function FollowUpTimeline() {
  return (
    <div className="w-[420px] max-w-full rounded-card-lg bg-white p-6 text-forest shadow-story-card-day below-md:w-full">
      <div className="flex items-center gap-3">
        <span className="grid size-10 flex-none place-items-center rounded-pill bg-forest text-sm font-semibold text-sage">
          {initials}
        </span>
        <div className="text-[17px] font-semibold">{name}</div>
        <span className="ml-auto text-xs text-forest/68">{label}</span>
      </div>

      <ol className="mt-[18px] flex flex-col">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="flex gap-3 border-t border-forest/12 py-2.5 story-pin:group-data-[play=4]/story:animate-story-in"
            style={stepDelay(index)}
          >
            <span className="grid size-[22px] flex-none place-items-center rounded-pill bg-green-deep text-white">
              <CheckIcon className="size-3" />
            </span>
            <div className="flex-1">
              <div className="text-[15px] font-medium">{step.title}</div>
              <div className="text-xs text-forest/68">{step.when}</div>
            </div>
            <Chip variant="done" className="self-center">
              {step.status}
            </Chip>
          </li>
        ))}
      </ol>

      <div
        className="mt-3 flex items-center gap-3 rounded-card bg-forest px-[18px] py-4 text-white story-pin:group-data-[play=4]/story:animate-story-in"
        style={{ animationDelay: "2.2s" }}
      >
        <span className="grid size-9 flex-none place-items-center rounded-pill bg-sage text-ink">
          <CheckIcon className="size-[18px]" />
        </span>
        <div>
          <div className="text-xs font-semibold tracking-label text-sage uppercase">
            {booked.label}
          </div>
          <div className="text-lg font-semibold">{booked.deal}</div>
        </div>
      </div>
    </div>
  );
}
