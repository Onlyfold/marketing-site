import { HeroProductCard } from "../HeroProductCard";
import { followUpContent, heroContent } from "../hero.content";
import { CardRow } from "./CardRow";

const card = heroContent.cards[2];

export function FollowUpCard() {
  return (
    <HeroProductCard title={card.title} tag={card.tag}>
      {followUpContent.steps.map((step, index) => (
        <CardRow
          key={step.title}
          leading={
            <span className="grid size-6 flex-none place-items-center rounded-pill bg-sage text-xs/none font-semibold text-ink">
              {index + 1}
            </span>
          }
          title={step.title}
          detail={step.detail}
          status={step.status}
        />
      ))}
    </HeroProductCard>
  );
}
