"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { ArrowRightIcon } from "@/components/icons/ArrowRightIcon";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/Button";
import { TrustBadge } from "@/components/ui/TrustBadge";
import { cn } from "@/lib/cn";
import { headerLabels, menuNote } from "./site-header.content";
import type { NavAction, NavItem } from "./site-header.types";

interface MobileNavProps {
  readonly id: string;
  readonly isOpen: boolean;
  readonly items: readonly NavItem[];
  readonly action: NavAction;
  readonly onNavigate: () => void;
}

const LINK_CLASS =
  "flex h-16 items-center justify-between border-b border-white/10 text-[28px] font-medium tracking-[-0.6px] text-white transition-colors duration-200 ease-base hover:text-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage";

/**
 * Full-screen night menu below `lg`. The header bar (logo and close button) stays above it.
 * Inert while closed; focuses its first link on open.
 */
export function MobileNav({
  id,
  isOpen,
  items,
  action,
  onNavigate,
}: MobileNavProps) {
  const reduceMotion = useReducedMotion();
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const hiddenY = reduceMotion ? 0 : -12;

  useEffect(() => {
    if (isOpen) {
      firstLinkRef.current?.focus();
    }
  }, [isOpen]);

  return (
    <motion.div
      id={id}
      className={cn(
        "fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink px-5 pt-[100px] pb-7 lg:hidden",
        // The header wrapper ignores pointer events; the open menu must not.
        isOpen ? "pointer-events-auto" : "pointer-events-none",
      )}
      initial={{ opacity: 0, y: hiddenY }}
      animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : hiddenY }}
      transition={{ duration: 0.24, ease: "easeOut" }}
      data-lenis-prevent
      inert={!isOpen}
      aria-hidden={!isOpen}
    >
      <nav aria-label={headerLabels.mobileNav} className="flex flex-col">
        {items.map((item, index) => (
          <Link
            key={item.label}
            ref={index === 0 ? firstLinkRef : undefined}
            href={item.href}
            className={LINK_CLASS}
            onClick={onNavigate}
          >
            {item.label}
            <ArrowRightIcon className="size-[18px] text-sage" />
          </Link>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-3 pt-8">
        <div className="flex flex-wrap gap-2">
          <TrustBadge kind="meta" size="xs" />
          <TrustBadge kind="whatsapp" size="xs" />
        </div>
        <Button
          href={action.href}
          size="lg"
          icon={<WhatsAppIcon variant="bubble" className="size-[18px]" />}
          className="h-14 gap-2.5 text-[17px]"
          onClick={onNavigate}
        >
          {action.label}
        </Button>
        <p className="text-center text-[13px] text-white/62">{menuNote}</p>
      </div>
    </motion.div>
  );
}
