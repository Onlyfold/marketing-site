import { useId } from "react";
import { cn } from "@/lib/cn";
import type { FaqItemContent } from "./faq.content";

interface FaqAccordionItemProps extends FaqItemContent {
  readonly isOpen: boolean;
  readonly onToggle: () => void;
}

/** One disclosure; the answer stays in the HTML when closed (inert, zero height). */
export function FaqAccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
}: FaqAccordionItemProps) {
  const panelId = useId();
  const buttonId = useId();

  return (
    <li className="rounded-card bg-white ring-1 ring-forest/10 ring-inset">
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="flex min-h-14 w-full cursor-pointer items-center gap-4 rounded-card px-4 py-3.5 text-left text-[16px]/[1.35] font-medium text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-deep md:min-h-16 md:px-[22px] md:py-[18px] md:text-[18px]/[1.35]"
        >
          {question}
          {/* The +/− is drawn by CSS from data-glyph, so the h3's text is the question alone. */}
          <span
            aria-hidden="true"
            data-glyph={isOpen ? "−" : "+"}
            className={cn(
              "ml-auto grid size-7 shrink-0 place-items-center rounded-pill text-[18px]/none transition-colors duration-300 ease-base before:content-[attr(data-glyph)] motion-reduce:transition-none",
              isOpen ? "bg-forest text-white" : "bg-forest/6 text-forest",
            )}
          />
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
          <p className="max-w-[640px] px-4 pb-4 text-[15px]/6 text-forest/80 md:px-[22px] md:pb-5 md:text-[16px]/6">
            {answer}
          </p>
        </div>
      </div>
    </li>
  );
}
