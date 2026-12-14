import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRightIcon } from "@/components/icons/ArrowRightIcon";
import { cn } from "@/lib/cn";
import type { Href, ThemeName } from "@/types/links";

export type ButtonVariant = "primary" | "secondary" | "link";
export type ButtonSize = "sm" | "md" | "lg";

const BASE =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-pill text-sm/6 font-semibold whitespace-nowrap transition-[background-color,color,transform,box-shadow] duration-200 ease-base focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98]";

const SIZES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-[22px]",
  lg: "h-13 px-7 text-[15px]",
};

const FOCUS: Record<ThemeName, string> = {
  night: "focus-visible:outline-sage",
  day: "focus-visible:outline-green-deep",
};

const VARIANTS: Record<ButtonVariant, Record<ThemeName, string>> = {
  primary: {
    night: "bg-white text-forest hover:bg-mist-hover",
    day: "bg-forest text-white hover:bg-forest-hover",
  },
  secondary: {
    night: "text-white ring-1 ring-white/28 ring-inset hover:bg-sage/14",
    day: "text-forest ring-1 ring-forest/30 ring-inset hover:bg-green/12",
  },
  link: {
    night: "text-white hover:text-sage",
    day: "text-forest hover:text-green-deep",
  },
};

interface CommonProps {
  readonly variant?: ButtonVariant;
  readonly tone?: ThemeName;
  readonly size?: ButtonSize;
  readonly className?: string;
  /** Leading icon, e.g. `<WhatsAppIcon className="size-4" />`. */
  readonly icon?: ReactNode;
  readonly children: ReactNode;
}

type LinkButtonProps = CommonProps & { readonly href: Href } & Omit<
    ComponentProps<typeof Link>,
    "href" | "className" | "children"
  >;

type NativeButtonProps = CommonProps & { readonly href?: undefined } & Omit<
    ComponentProps<"button">,
    "className" | "children"
  >;

export type ButtonProps = LinkButtonProps | NativeButtonProps;

/**
 * Pill button. Renders a Link when `href` is given, otherwise a native button.
 * `https://` hrefs open in a new tab. The `link` variant is an inline text action with an arrow.
 */
export function Button({
  variant = "primary",
  tone = "night",
  size = "md",
  className,
  icon,
  children,
  ...props
}: ButtonProps) {
  const isLink = variant === "link";
  const classes = cn(
    BASE,
    FOCUS[tone],
    isLink ? "group h-auto p-0" : SIZES[size],
    VARIANTS[variant][tone],
    className,
  );
  const content = (
    <>
      {icon}
      {children}
      {isLink && (
        <ArrowRightIcon className="transition-transform duration-200 ease-base group-hover:translate-x-[3px]" />
      )}
    </>
  );

  if (props.href !== undefined) {
    const external = props.href.startsWith("https://");
    return (
      <Link
        className={classes}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        {...props}
      >
        {content}
      </Link>
    );
  }

  const { href: _href, type = "button", ...buttonProps } = props;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
