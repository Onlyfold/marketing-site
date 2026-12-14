import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import type { Href, ThemeName } from "@/types/links";
import { logoContent } from "./logo.content";

interface LogoProps {
  readonly tone: ThemeName;
  readonly href?: Href;
  readonly className?: string;
  /** Replaces the default 28px height, e.g. for a header that resizes its mark. */
  readonly imageClassName?: string;
}

/** Onlyfold AI wordmark: white on night grounds, forest on day grounds. 28px tall. */
export function Logo({
  tone,
  href = "/",
  className,
  imageClassName,
}: LogoProps) {
  const { src, width, height, alt } = logoContent[tone];

  return (
    <Link href={href} className={cn("inline-flex", className)}>
      <Image
        src={src}
        width={width}
        height={height}
        alt={alt}
        // The inactive tone is display:none; eager so it is fetched before the header flips.
        loading="eager"
        className={cn("h-7 w-auto", imageClassName)}
      />
    </Link>
  );
}
