import { MetaIcon } from "@/components/icons/MetaIcon";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { cn } from "@/lib/cn";
import type { ThemeName } from "@/types/links";
import { trustBadgeLabels, type TrustBadgeKind } from "./trust-badges.content";

/**
 * Where the badge sits; each matches its v2 board.
 * `lg` hero (Main) · `md` Meta section (Meta) · `sm` footer (Closing) · `xs` mobile menu (MobileNav).
 */
export type TrustBadgeSize = "lg" | "md" | "sm" | "xs";

interface TrustBadgeProps {
  readonly kind: TrustBadgeKind;
  readonly tone?: ThemeName;
  readonly size?: TrustBadgeSize;
  readonly className?: string;
}

const TONES: Record<ThemeName, string> = {
  night: "bg-glass text-white ring-white/12",
  day: "bg-white text-forest ring-forest/12",
};

const SIZES: Record<
  TrustBadgeSize,
  {
    readonly badge: string;
    /** Padding, with the leading mark on the left. */
    readonly withMark: string;
    readonly meta: string;
    readonly whatsapp: string;
    /** The hero's mark carries the white glyph; the smaller ones are the bubble alone. */
    readonly whatsappVariant: "color" | "bubble";
  }
> = {
  lg: {
    badge: "h-9 gap-2 text-sm",
    withMark: "pr-4 pl-3",
    meta: "h-3 w-5",
    whatsapp: "size-4",
    whatsappVariant: "color",
  },
  md: {
    badge: "h-[34px] gap-2 text-sm",
    withMark: "pr-3.5 pl-2.5",
    meta: "h-3 w-5",
    whatsapp: "size-4",
    whatsappVariant: "color",
  },
  sm: {
    badge: "h-[34px] gap-2 text-[13px]",
    withMark: "pr-3.5 pl-2.5",
    meta: "h-[11px] w-[18px]",
    whatsapp: "size-3.5",
    whatsappVariant: "bubble",
  },
  xs: {
    badge: "h-8 gap-1.5 text-[12.5px]",
    withMark: "pr-3 pl-2.5",
    meta: "h-[11px] w-[18px]",
    whatsapp: "size-[13px]",
    whatsappVariant: "bubble",
  },
};

/** Glass pill stating a credential, led by its bare mark. */
export function TrustBadge({
  kind,
  tone = "night",
  size = "md",
  className,
}: TrustBadgeProps) {
  const styles = SIZES[size];

  return (
    <span
      className={cn(
        "inline-flex flex-none items-center rounded-pill font-medium whitespace-nowrap ring-1 ring-inset",
        styles.badge,
        styles.withMark,
        TONES[tone],
        className,
      )}
    >
      {kind === "meta" ? (
        <MetaIcon className={cn("flex-none text-meta-blue", styles.meta)} />
      ) : (
        <WhatsAppIcon
          variant={styles.whatsappVariant}
          className={cn("flex-none", styles.whatsapp)}
        />
      )}
      {trustBadgeLabels[kind]}
    </span>
  );
}
