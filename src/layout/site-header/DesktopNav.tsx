import Link from "next/link";
import { cn } from "@/lib/cn";
import { GLASS_SURFACE_CLASS, NAV_LINK_CLASS } from "./nav-link-styles";
import { headerLabels } from "./site-header.content";
import type { NavItem } from "./site-header.types";

/** Centred glass pill of section links. Shown from `lg`. */
export function DesktopNav({ items }: { readonly items: readonly NavItem[] }) {
  return (
    <nav
      aria-label={headerLabels.primaryNav}
      className={cn(
        "hidden gap-0.5 rounded-pill p-1 lg:flex",
        GLASS_SURFACE_CLASS,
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
