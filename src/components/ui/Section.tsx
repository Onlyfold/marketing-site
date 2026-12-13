import type { ComponentProps } from "react";
import type { SectionId, ThemeName } from "@/types/links";

interface SectionProps extends Omit<ComponentProps<"section">, "id"> {
  readonly id: SectionId;
  /** Ground colour of the section; the header reads it as `data-header-theme`. */
  readonly theme?: ThemeName;
}

/** The only component that renders a <section> landmark, keyed by a known anchor id. */
export function Section({ id, theme, ...props }: SectionProps) {
  return <section id={id} data-header-theme={theme} {...props} />;
}
