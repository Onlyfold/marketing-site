import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { TrustBadge } from "@/components/ui/TrustBadge";
import { FooterLinkColumn } from "./FooterLinkColumn";
import { footerContent, footerLinkGroups } from "./site-footer.content";

const CONTACT_LINK =
  "rounded-sm transition-colors duration-200 ease-base hover:text-white focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage";

export function SiteFooter() {
  const { contact } = footerContent;

  return (
    <footer
      data-header-theme="night"
      className="bg-ink px-5 pt-16 pb-8 text-white/62 md:px-6"
    >
      <Container className="max-w-[1200px] px-0 md:px-0">
        <div className="grid gap-8 md:grid-cols-[2fr_repeat(3,1fr)]">
          <div className="grid max-w-[300px] content-start gap-4">
            <Logo tone="night" />
            <p className="text-sm/5">{footerContent.tagline}</p>
            <TrustBadge
              kind={footerContent.badge}
              tone="night"
              className="justify-self-start"
            />
            <p className="text-sm/5 text-white/78">
              <a href={contact.phone.href} className={CONTACT_LINK}>
                {contact.phone.label}
              </a>
              <span aria-hidden="true"> · </span>
              <a href={contact.email.href} className={CONTACT_LINK}>
                {contact.email.label}
              </a>
            </p>
          </div>

          <nav
            aria-label={footerContent.navLabel}
            className="grid gap-8 md:col-span-3 md:grid-cols-subgrid"
          >
            {footerLinkGroups.map((group) => (
              <FooterLinkColumn key={group.id} {...group} />
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-white/12 pt-6 text-label/[18px]">
          <span>{footerContent.copyright}</span>
          <span>{footerContent.madeIn}</span>
        </div>
      </Container>
    </footer>
  );
}
