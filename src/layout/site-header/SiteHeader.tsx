"use client";

import { useLenis } from "lenis/react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/config/site";
import { DesktopNav } from "./DesktopNav";
import { HeaderThemeSync } from "./HeaderThemeSync";
import { lockHeaderTheme, unlockHeaderTheme } from "./header-theme";
import { MenuToggleButton } from "./MenuToggleButton";
import { MobileNav } from "./MobileNav";
import { menuAction, navAction, navItems } from "./site-header.content";
import { useScrolledPast } from "./use-scrolled-past";

const DESKTOP_QUERY = "(min-width: 64rem)";
/** Scrolled past this many px the full-width bar becomes the glass pill. */
const STUCK_AFTER_PX = 24;

// Stuck: 20px in the mobile pill (MobileNav board), 22px in the desktop pill.
const LOGO_CLASS =
  "h-[22px] ease-morph transition-[height] duration-700 lg:h-[26px] group-data-[stuck=true]/header:h-5 group-data-[stuck=true]/header:lg:h-[22px]";

const BAR_CLASS = [
  // Top state: transparent bar, 72px (88px from lg). Mobile-first so `lg` never half-applies.
  "pointer-events-auto relative z-50 flex h-[72px] w-full items-center gap-1.5 rounded-pill pr-2 pl-5 lg:h-[88px] lg:px-12",
  // Width, height, margin and padding morph together on one gentle curve; the glass fades in alongside.
  "ease-morph [transition-duration:.8s,.7s,.7s,.7s,.5s,.5s,.5s] [transition-property:width,height,margin-top,padding,background-color,box-shadow,backdrop-filter]",
  // Pill: 370px (MobileNav board) with 10px side insets on narrower screens, centred, below lg;
  // 300px from lg (HeaderStates board).
  "group-data-[stuck=true]/header:mt-2.5 group-data-[stuck=true]/header:h-[52px] group-data-[stuck=true]/header:w-[min(370px,calc(100%-20px))] group-data-[stuck=true]/header:pr-1.5 group-data-[stuck=true]/header:pl-[18px] group-data-[stuck=true]/header:lg:w-[300px] group-data-[stuck=true]/header:lg:pr-2 group-data-[stuck=true]/header:lg:pl-[17px]",
  // Glass is white: faint over night; over day a frosted .62 with a hairline ring below lg, .22 from lg.
  "group-data-[stuck=true]/header:bg-white/14 group-data-[stuck=true]/header:shadow-header-pill group-data-[stuck=true]/header:backdrop-blur-[22px] group-data-[stuck=true]/header:backdrop-saturate-[1.6] group-data-[stuck=true]/header:header-day:bg-white/62 group-data-[stuck=true]/header:header-day:shadow-header-pill-day group-data-[stuck=true]/header:header-day:lg:bg-white/22 group-data-[stuck=true]/header:header-day:lg:shadow-header-pill",
].join(" ");

/**
 * Fixed header: a transparent bar (logo, four centred links, demo button) that becomes a
 * small glass pill once the page scrolls past 24px. Night or day follows the section under it
 * (`HeaderThemeSync`); below `lg` the links move into a full-screen night menu.
 */
export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  const isScrolled = useScrolledPast(STUCK_AFTER_PX);
  // The open menu shows the plain bar (logo and close button) over its own sheet.
  const isStuck = isScrolled && !isMenuOpen;

  // The open menu is always night, so the header must be too, whatever is scrolled under it.
  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }
    lockHeaderTheme("night");
    return unlockHeaderTheme;
  }, [isMenuOpen]);

  // Freeze the page under the open menu: Lenis stops handling input and the root stops scrolling.
  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }
    lenis?.stop();
    const root = document.documentElement;
    root.style.overflow = "hidden";
    // Keep keyboard focus (and assistive tech) in the menu, not in the page behind it.
    const page = document.querySelectorAll("main, footer");
    page.forEach((element) => element.setAttribute("inert", ""));
    return () => {
      root.style.overflow = "";
      page.forEach((element) => element.removeAttribute("inert"));
      lenis?.start();
    };
  }, [isMenuOpen, lenis]);

  // The menu only exists below `lg`; close it when the viewport grows past that.
  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    };
    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape" && isMenuOpen) {
      closeMenu();
      toggleRef.current?.focus();
    }
  };

  return (
    <header
      onKeyDown={handleKeyDown}
      data-stuck={isStuck}
      className="group/header pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center"
    >
      <HeaderThemeSync />

      <div className={BAR_CLASS}>
        <Logo
          tone="night"
          href={siteConfig.links.home}
          className="header-day:hidden"
          imageClassName={LOGO_CLASS}
        />
        <Logo
          tone="day"
          href={siteConfig.links.home}
          className="hidden header-day:inline-flex"
          imageClassName={LOGO_CLASS}
        />

        <DesktopNav items={navItems} isStuck={isStuck} />

        <div className="ml-auto flex items-center gap-1.5">
          <Button
            href={navAction.href}
            className={cn(
              "h-10 px-4 text-sm [transition-property:background-color,color,transform,box-shadow,height,padding,font-size] [transition-duration:.3s,.3s,.2s,.2s,.7s,.7s,.7s] ease-morph group-data-[stuck=true]/header:px-3.5 group-data-[stuck=true]/header:text-[13.5px] group-data-[stuck=true]/header:lg:h-9 group-data-[stuck=true]/header:lg:px-[15px] header-day:bg-forest header-day:text-white header-day:hover:bg-forest-hover header-day:focus-visible:outline-green-deep",
              isMenuOpen && "hidden",
            )}
          >
            {navAction.label}
          </Button>
          <MenuToggleButton
            isOpen={isMenuOpen}
            buttonRef={toggleRef}
            controls={menuId}
            onClick={() => setIsMenuOpen((open) => !open)}
          />
        </div>
      </div>

      <MobileNav
        id={menuId}
        isOpen={isMenuOpen}
        items={navItems}
        action={menuAction}
        onNavigate={closeMenu}
      />
    </header>
  );
}
