"use client";

import { useLenis } from "lenis/react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/config/site";
import { DesktopNav } from "./DesktopNav";
import { HeaderThemeSync } from "./HeaderThemeSync";
import { lockHeaderTheme, unlockHeaderTheme } from "./header-theme";
import { MenuToggleButton } from "./MenuToggleButton";
import { MobileNav } from "./MobileNav";
import { navAction, navItems } from "./site-header.content";

const DESKTOP_QUERY = "(min-width: 64rem)";

/**
 * Fixed header: logo, a centred glass pill of section links and the demo button.
 * Night or day follows the section under it (`HeaderThemeSync`); below `lg` the pill
 * becomes a menu button that opens a night menu.
 */
export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();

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
      className="fixed inset-x-0 top-0 z-50 grid grid-cols-[1fr_auto] items-center gap-4 px-4 py-3 lg:grid-cols-[1fr_auto_1fr] lg:px-6 lg:py-4"
    >
      <HeaderThemeSync />

      <div className="relative z-50 justify-self-start">
        <Logo
          tone="night"
          href={siteConfig.links.home}
          className="header-day:hidden"
        />
        <Logo
          tone="day"
          href={siteConfig.links.home}
          className="hidden header-day:inline-flex"
        />
      </div>

      <DesktopNav items={navItems} />

      <div className="relative z-50 flex items-center gap-2 justify-self-end">
        <Button
          href={navAction.href}
          size="sm"
          icon={<WhatsAppIcon className="size-4" />}
          className="header-day:bg-forest header-day:text-white header-day:hover:bg-forest-hover header-day:focus-visible:outline-green-deep"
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

      <MobileNav
        id={menuId}
        isOpen={isMenuOpen}
        items={navItems}
        action={navAction}
        onNavigate={closeMenu}
      />
    </header>
  );
}
