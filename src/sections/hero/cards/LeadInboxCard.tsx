import Image from "next/image";
import { HeroProductCard } from "../HeroProductCard";
import { heroContent, leadInboxContent } from "../hero.content";
import { CardRow } from "./CardRow";

const card = heroContent.cards[0];

export function LeadInboxCard() {
  return (
    <HeroProductCard title={card.title} tag={card.tag}>
      {leadInboxContent.leads.map((lead) => (
        <CardRow
          key={lead.name}
          leading={
            <span className="grid size-7 flex-none place-items-center rounded-md bg-white">
              <Image
                {...lead.source}
                alt={lead.source.alt}
                className="size-[18px] object-contain"
                sizes="18px"
              />
            </span>
          }
          title={lead.name}
          detail={lead.detail}
          status={lead.status}
        />
      ))}
    </HeroProductCard>
  );
}
