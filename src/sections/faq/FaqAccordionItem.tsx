"use client";

import { useId, useState } from "react";
import { PlusIcon } from "@/components/icons/PlusIcon";
import { cn } from "@/lib/cn";
import type { FaqItemContent } from "./faq.content";

interface FaqAccordionItemProps extends FaqItemContent {
  readonly defaultOpen?: boolean;
}

/** One disclosure; items open independently and the answer stays in the HTML when closed. */
export function FaqAccordionItem({
  question,
  answer,
  defaultOpen = false,
}: FaqAccordionItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const panelId = useId();
  const buttonId = useId();

  return (
    <li className="rounded-chip bg-white ring-1 ring-forest/12 ring-inset">
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-chip px-5 py-[22px] text-left text-[18px]/6 font-medium tracking-[-0.18px] text-forest focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-green-deep md:px-6"
        >
          {question}
          <span
            className={cn(
              "grid size-8 shrink-0 place-items-center rounded-pill transition-[transform,background-color,color] duration-300 ease-base motion-reduce:transition-none",
              isOpen
                ? "rotate-45 bg-green-deep text-white"
                : "bg-paper text-forest",
            )}
          >
            <PlusIcon className="size-3.5" />
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!isOpen}
        className={cn(
          "grid transition-[grid-template-rows] duration-[350ms] ease-base motion-reduce:transition-none",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <p className="max-w-[680px] px-5 pb-[22px] text-body text-forest/80 md:px-6">
            {answer}
          </p>
        </div>
      </div>
    </li>
  );
}
