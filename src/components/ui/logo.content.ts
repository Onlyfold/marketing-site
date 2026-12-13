import type { ThemeName } from "@/types/links";

const alt = "Onlyfold AI";

export const logoContent: Record<
  ThemeName,
  { src: string; width: number; height: number; alt: string }
> = {
  night: {
    src: "/images/brand/onlyfold-logo-white.svg",
    width: 1044,
    height: 202,
    alt,
  },
  day: {
    src: "/images/brand/onlyfold-logo-forest.svg",
    width: 1044,
    height: 202,
    alt,
  },
};
