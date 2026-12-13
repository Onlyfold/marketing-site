import { CheckIcon } from "@/components/icons/CheckIcon";
import { journeyContent } from "./hero.content";

const { close } = journeyContent;

/** Close station body: the green paid tile. */
export function JourneyClose() {
  return (
    <div className="flex flex-1 items-center gap-3.5 rounded-[14px] bg-mint px-4 py-3.5 text-mint-ink motion-safe:animate-rise">
      <span className="grid size-11 flex-none place-items-center rounded-pill bg-mint-ink text-mint">
        <CheckIcon className="size-[22px]" />
      </span>
      <span>
        <span className="block text-[30px]/[34px] font-semibold tracking-[-0.8px] tabular-nums">
          {close.amount}
        </span>
        <span className="block text-label font-semibold opacity-85">
          {close.detail}
        </span>
      </span>
    </div>
  );
}
