"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/Button";
import { TrustBadge } from "@/components/ui/TrustBadge";
import { cn } from "@/lib/cn";
import { headerLabels } from "./site-header.content";
import type { NavAction, NavItem } from "./site-header.types";

interface MobileNavProps {
  readonly id: string;
  readonly isOpen: boolean;
  readonly items: readonly NavItem[];
  readonly action: NavAction;
  readonly onNavigate: () => void;
}

const LINK_CLASS =
  "border-b border-white/12 px-1 py-4 text-[26px]/8 font-medium tracking-[-0.6px] text-white transition-colors duration-200 ease-base hover:text-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage";

/** Full-screen night menu below `lg`. Inert while closed; focuses its first link on open. */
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
        "fixed inset-0 z-40 flex flex-col gap-6 overflow-y-auto bg-ink px-6 pt-24 pb-8 lg:hidden",
        !isOpen && "pointer-events-none",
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
          </Link>
        ))}
      </nav>

      <div className="mt-6 flex flex-col gap-4">
        <Button
          href={action.href}
          size="lg"
          icon={<WhatsAppIcon className="size-4" />}
          onClick={onNavigate}
        >
          {action.label}
        </Button>
        <div className="flex flex-wrap gap-2">
          <TrustBadge kind="meta" />
          <TrustBadge kind="whatsapp" />
        </div>
      </div>
    </motion.div>
  );
}
