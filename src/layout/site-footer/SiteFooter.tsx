import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { TrustBadge } from "@/components/ui/TrustBadge";
import { FooterLinkColumn } from "./FooterLinkColumn";
import { footerColumns, footerContent } from "./site-footer.content";

export function SiteFooter() {
  return (
    <footer
      data-header-theme="night"
      className="bg-ink px-5 pb-8 text-white md:px-6 md:pb-10"
    >
      <Container className="max-w-[1200px] px-0 md:px-0">
        <div className="flex flex-wrap items-start justify-between gap-10 border-t border-white/12 pt-14">
          <div className="flex max-w-[420px] flex-col gap-4">
            <Logo tone="night" className="self-start" />
            <p className="text-[20px]/7 font-medium">{footerContent.tagline}</p>
            <ul className="flex flex-wrap gap-2.5">
              {footerContent.badges.map((kind) => (
                <li key={kind}>
                  <TrustBadge kind={kind} tone="night" size="sm" />
                </li>
              ))}
            </ul>
          </div>

          <nav
            aria-label={footerContent.navLabel}
            className="flex flex-wrap gap-10 md:gap-[72px]"
          >
            {footerColumns.map((column) => (
              <FooterLinkColumn key={column.id} {...column} />
            ))}
          </nav>
        </div>

        <p className="mt-12 text-[14px] text-white/62">
          {footerContent.copyright}
        </p>
      </Container>
    </footer>
  );
}
