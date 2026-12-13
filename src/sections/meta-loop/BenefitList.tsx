import type { Benefit } from "./meta-loop.types";

interface BenefitListProps {
  readonly benefits: readonly Benefit[];
}

/** Icon tile, h3 title and one line per benefit. */
export function BenefitList({ benefits }: BenefitListProps) {
  return (
    <ul className="mt-8 flex flex-col gap-[18px]">
      {benefits.map((benefit) => (
        <li key={benefit.title} className="flex gap-3.5">
          <span
            aria-hidden="true"
            className="grid size-9 flex-none place-items-center rounded-lg bg-green/12 text-green-deep"
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path
                d={benefit.icon}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div>
            <h3 className="text-[17px] font-semibold text-forest">
              {benefit.title}
            </h3>
            <p className="text-[15px]/[22px] text-forest/68">{benefit.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
