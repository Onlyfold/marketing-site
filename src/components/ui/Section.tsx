import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import type { SectionId, ThemeName } from "@/types/links";

interface SectionProps extends Omit<ComponentProps<"section">, "id"> {
  readonly id: SectionId;
  /** Ground colour of the section; the header reads it as `data-header-theme`. */
  readonly theme: ThemeName;
}

/**
 * The only component that renders a <section> landmark, keyed by a known anchor id.
 * Focusable from script only (`tabIndex -1`), so an anchor link can move keyboard focus to the
 * section it scrolled to; it never joins the tab order and draws no outline.
 */
export function Section({ id, theme, className, ...props }: SectionProps) {
  return (
    <section
      id={id}
      data-header-theme={theme}
      tabIndex={-1}
      className={cn("outline-none", className)}
      {...props}
    />
  );
}
