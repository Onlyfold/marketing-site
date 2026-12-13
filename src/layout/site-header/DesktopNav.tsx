import Link from "next/link";
import { cn } from "@/lib/cn";
import { NAV_LINK_CLASS } from "./nav-link-styles";
import { headerLabels } from "./site-header.content";
import type { NavItem } from "./site-header.types";

/**
 * Section links centred in the bar. Shown from `lg`; fades out (and leaves the tab order)
 * while the bar is a pill, fading back in after the bar has widened.
 */
export function DesktopNav({
  items,
  isStuck,
}: {
  readonly items: readonly NavItem[];
  readonly isStuck: boolean;
}) {
  return (
    <nav
      aria-label={headerLabels.primaryNav}
      className={cn(
        "absolute left-1/2 hidden -translate-x-1/2 gap-1.5 transition-[opacity,visibility] delay-120 duration-300 ease-base lg:flex",
        isStuck && "invisible opacity-0 delay-0 duration-120",
      )}
    >
      {items.map((item) => (
        <Link key={item.label} href={item.href} className={NAV_LINK_CLASS}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
