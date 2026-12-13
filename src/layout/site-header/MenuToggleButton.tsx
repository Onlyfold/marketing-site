import type { Ref } from "react";
import { cn } from "@/lib/cn";
import { GLASS_SURFACE_CLASS } from "./nav-link-styles";
import { headerLabels } from "./site-header.content";

interface MenuToggleButtonProps {
  readonly isOpen: boolean;
  readonly controls: string;
  readonly onClick: () => void;
  readonly buttonRef?: Ref<HTMLButtonElement>;
}

/** 40px glass button that swaps its two bars for a cross. Hidden from `lg`. */
export function MenuToggleButton({
  isOpen,
  controls,
  onClick,
  buttonRef,
}: MenuToggleButtonProps) {
  return (
    <button
      ref={buttonRef}
      type="button"
      className={cn(
        "grid size-10 cursor-pointer place-items-center rounded-pill text-white transition-colors duration-200 ease-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage lg:hidden header-day:text-forest header-day:focus-visible:outline-green-deep",
        GLASS_SURFACE_CLASS,
      )}
      aria-expanded={isOpen}
      aria-controls={controls}
      aria-label={isOpen ? headerLabels.closeMenu : headerLabels.openMenu}
      onClick={onClick}
    >
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <path
          d={isOpen ? "M4 4l12 12M16 4L4 16" : "M3 6h14M3 14h14"}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
