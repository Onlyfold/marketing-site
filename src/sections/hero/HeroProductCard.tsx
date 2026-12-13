import type { ReactNode } from "react";

interface HeroProductCardProps {
  readonly title: string;
  readonly tag: string;
  readonly children: ReactNode;
}

/** One of the three product cards under the hero: tag, title, and a UI fragment pinned to the bottom. */
export function HeroProductCard({
  title,
  tag,
  children,
}: HeroProductCardProps) {
  return (
    <article
      data-reveal="hero"
      className="flex min-h-[340px] flex-col gap-6 overflow-hidden rounded-card-lg bg-forest-panel p-6 shadow-dark ring-1 ring-white/12 transition-transform duration-[350ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] ring-inset hover:-translate-y-1.5 motion-reduce:transition-none below-md:min-h-0"
    >
      <div className="flex flex-col gap-6">
        <span className="text-xs/4 font-semibold tracking-[0.2px] text-sage">
          {tag}
        </span>
        <h3 className="max-w-[220px] text-h3 font-medium tracking-h3 text-white">
          {title}
        </h3>
      </div>
      <div className="mt-auto flex flex-col gap-2">{children}</div>
    </article>
  );
}
