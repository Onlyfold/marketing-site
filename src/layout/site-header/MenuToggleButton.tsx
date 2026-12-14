import type { Ref } from "react";
import { cn } from "@/lib/cn";
import { headerLabels } from "./site-header.content";

interface MenuToggleButtonProps {
  readonly isOpen: boolean;
  readonly controls: string;
  readonly onClick: () => void;
  readonly buttonRef?: Ref<HTMLButtonElement>;
}

/** 44px bare button that swaps its two bars for a cross. Hidden from `lg`. */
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
        "grid size-11 cursor-pointer place-items-center rounded-pill text-white transition-colors duration-200 ease-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage lg:hidden header-day:text-forest header-day:focus-visible:outline-green-deep",
      )}
      aria-expanded={isOpen}
      aria-controls={controls}
      aria-label={isOpen ? headerLabels.closeMenu : headerLabels.openMenu}
      onClick={onClick}
    >
      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
        <path
          d={isOpen ? "M3 3l14 14M17 3L3 17" : "M1 5h18M1 15h18"}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
