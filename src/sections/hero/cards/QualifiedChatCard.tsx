import { Chip } from "@/components/ui/Chip";
import { cn } from "@/lib/cn";
import { HeroProductCard } from "../HeroProductCard";
import { heroContent, qualifiedChatContent } from "../hero.content";

const card = heroContent.cards[1];
const { incoming, outgoing, chips } = qualifiedChatContent;

const BUBBLE =
  "rounded-[10px] px-2.5 pt-[7px] pb-1.5 text-[13px]/[18px] text-wa-ink shadow-bubble";
const META = "mt-0.5 block text-right text-[10.5px]/3 text-wa-muted";

export function QualifiedChatCard() {
  return (
    <HeroProductCard title={card.title} tag={card.tag}>
      <div className={cn(BUBBLE, "self-start rounded-tl-sm bg-white")}>
        {incoming.text}
        <span className={META}>{incoming.time}</span>
      </div>
      <div className={cn(BUBBLE, "self-end rounded-tr-sm bg-wa-bubble-out")}>
        {outgoing.text}
        <span className={META}>
          {outgoing.time}{" "}
          <b aria-hidden="true" className="font-normal text-wa-tick">
            {outgoing.ticks}
          </b>
        </span>
      </div>
      <div className="flex justify-end gap-1.5">
        {chips.map((chip) => (
          <Chip key={chip.label} variant={chip.variant}>
            {chip.label}
          </Chip>
        ))}
      </div>
    </HeroProductCard>
  );
}
