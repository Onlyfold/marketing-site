import Link from "next/link";
import { cn } from "@/lib/cn";
import type { NotListedContent } from "./industries.types";

interface NotListedProps {
  readonly content: NotListedContent;
  readonly className?: string;
}

/** "Not listed?" line with the demo link: under the cards on desktop, under the chat on mobile. */
export function NotListed({ content, className }: NotListedProps) {
  const external = content.cta.href.startsWith("https://");

  return (
    <p className={cn("text-[15px] text-forest/75", className)}>
      {content.text}{" "}
      <Link
        href={content.cta.href}
        className="font-semibold text-green-deep transition-colors hover:text-forest"
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {content.cta.label}
        <span aria-hidden="true"> {content.cta.arrow}</span>
      </Link>
    </p>
  );
}
