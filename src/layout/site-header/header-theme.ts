import type { ThemeName } from "@/types/links";

let wanted: ThemeName = "night";
let locked: ThemeName | null = null;

function apply(): void {
  document.documentElement.dataset.headerTheme = locked ?? wanted;
}

/** The single writer of `<html data-header-theme>`; the `header-day:` variant reads it. */
export function setHeaderTheme(theme: ThemeName): void {
  wanted = theme;
  apply();
}

/** Forces a theme (the open mobile menu is always night) until `unlockHeaderTheme`. */
export function lockHeaderTheme(theme: ThemeName): void {
  locked = theme;
  apply();
}

/** Releases the lock and restores the latest theme requested while it was held. */
export function unlockHeaderTheme(): void {
  locked = null;
  apply();
}
