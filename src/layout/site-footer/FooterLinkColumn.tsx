import Link from "next/link";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { EnvelopeIcon } from "./EnvelopeIcon";
import type { FooterColumn } from "./site-footer.content";

const LINK =
  "flex items-center gap-2 rounded-sm text-body text-white/85 transition-colors duration-200 ease-base hover:text-sage focus-visible:text-sage focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage";

export function FooterLinkColumn({ heading, links }: FooterColumn) {
  return (
    <div className="flex min-w-[150px] flex-col gap-3">
      {/* A label, not a heading: the closing CTA owns this part of the outline. */}
      <p className="mb-1 text-label font-semibold tracking-eyebrow text-sage uppercase">
        {heading}
      </p>
      {links.map(({ label, href, icon }) => {
        const content = (
          <>
            {icon === "whatsapp" && (
              <WhatsAppIcon variant="color" className="size-4" />
            )}
            {icon === "email" && <EnvelopeIcon className="size-4 text-sage" />}
            {label}
          </>
        );

        return href.startsWith("/") ? (
          <Link key={label} href={href} className={LINK}>
            {content}
          </Link>
        ) : (
          <a
            key={label}
            href={href}
            className={LINK}
            {...(href.startsWith("https://") && {
              target: "_blank",
              rel: "noopener noreferrer",
            })}
          >
            {content}
          </a>
        );
      })}
    </div>
  );
}
