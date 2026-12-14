"use client";

import { useState } from "react";
import type { FaqItemContent } from "./faq.content";
import { FaqAccordionItem } from "./FaqAccordionItem";

interface FaqListProps {
  readonly items: readonly FaqItemContent[];
}

/** One question open at a time; the first starts open, as on the board. */
export function FaqList({ items }: FaqListProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item, index) => (
        <FaqAccordionItem
          key={item.question}
          {...item}
          isOpen={index === openIndex}
          onToggle={() => setOpenIndex(index === openIndex ? -1 : index)}
        />
      ))}
    </ul>
  );
}
