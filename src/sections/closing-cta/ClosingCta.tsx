import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Section } from "@/components/ui/Section";
import { TrustBadge } from "@/components/ui/TrustBadge";
import { closingCtaContent } from "./closing-cta.content";

export function ClosingCta() {
  const { title, body, cta, trust } = closingCtaContent;

  return (
    <Section
      id="closing-cta"
      theme="night"
      className="bg-ink bg-[radial-gradient(60%_80%_at_50%_100%,color-mix(in_srgb,var(--color-sage)_14%,transparent),transparent_70%)] px-5 py-24 md:px-6 md:py-32"
    >
      <Container className="px-0 md:px-0">
        <RevealOnScroll className="flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-[720px] text-h2 font-medium tracking-display text-balance text-white below-md:text-h2-sm">
            {title}
          </h2>
          <p className="max-w-[560px] text-body-lg text-white/85">{body}</p>
          <Button
            href={cta.href}
            size="lg"
            tone="night"
            icon={<WhatsAppIcon className="size-5" />}
          >
            {cta.label}
          </Button>
          <ul className="flex flex-wrap justify-center gap-3">
            {trust.map((kind) => (
              <li key={kind}>
                <TrustBadge kind={kind} tone="night" />
              </li>
            ))}
          </ul>
        </RevealOnScroll>
      </Container>
    </Section>
  );
}
