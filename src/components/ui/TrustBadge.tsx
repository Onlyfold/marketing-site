import { MetaIcon } from "@/components/icons/MetaIcon";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { cn } from "@/lib/cn";
import type { ThemeName } from "@/types/links";
import { trustBadgeLabels, type TrustBadgeKind } from "./trust-badges.content";

interface TrustBadgeProps {
  readonly kind: TrustBadgeKind;
  readonly tone?: ThemeName;
  /** Drops the credential mark and its padding. */
  readonly plain?: boolean;
  readonly className?: string;
}

const TONES: Record<ThemeName, { badge: string; mark: string }> = {
  night: {
    badge: "bg-glass text-white ring-white/12",
    mark: "bg-forest-panel",
  },
  day: {
    badge: "bg-white/80 text-forest ring-forest/12",
    mark: "bg-white",
  },
};

/** Glass pill stating a credential, with its mark in a 22px disc. */
export function TrustBadge({
  kind,
  tone = "night",
  plain = false,
  className,
}: TrustBadgeProps) {
  const hasMark = !plain && kind !== "setup";
  const styles = TONES[tone];

  return (
    <span
      className={cn(
        "inline-flex h-8 items-center gap-2 rounded-pill pr-3.5 text-xs font-semibold tracking-[0.2px] whitespace-nowrap ring-1 backdrop-blur-[12px] ring-inset",
        hasMark ? "pl-1.5" : "pl-3.5",
        styles.badge,
        className,
      )}
    >
      {hasMark && (
        <span
          className={cn(
            "grid size-[22px] place-items-center rounded-pill",
            styles.mark,
          )}
        >
          {kind === "meta" ? (
            <MetaIcon className="size-3.5 text-meta-blue" />
          ) : (
            <WhatsAppIcon variant="color" className="size-3.5" />
          )}
        </span>
      )}
      {trustBadgeLabels[kind]}
    </span>
  );
}
