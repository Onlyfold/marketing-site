import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import type { BenefitContent } from "./meta-loop.content";

const ICON_PATHS = [
  "M10 2l2 5h5l-4 3 1.5 5L10 12l-4.5 3L7 10 3 7h5z",
  "M3 14l4-4 3 3 7-7",
  "M4 4v12h12M7 12l3-3 2 2 4-5",
] as const;

interface BenefitListProps {
  readonly benefits: readonly BenefitContent[];
}

/** Icon tile, h3 title and one sentence per benefit, with a hairline above each. */
export function BenefitList({ benefits }: BenefitListProps) {
  return (
    <ul className="grid gap-6">
      {benefits.map((benefit, index) => (
        <li key={benefit.title}>
          <RevealOnScroll className="grid grid-cols-[40px_1fr] gap-4 border-t border-line pt-6">
            <span
              aria-hidden="true"
              className="grid size-10 place-items-center rounded-lg bg-green/12 text-green-deep"
            >
              <svg viewBox="0 0 20 20" className="size-5" fill="none">
                <path
                  d={ICON_PATHS[index % ICON_PATHS.length]}
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <div>
              <h3 className="text-[20px]/[26px] font-medium tracking-h3 text-forest">
                {benefit.title}
              </h3>
              <p className="mt-1 text-body text-forest/80">{benefit.body}</p>
            </div>
          </RevealOnScroll>
        </li>
      ))}
    </ul>
  );
}
