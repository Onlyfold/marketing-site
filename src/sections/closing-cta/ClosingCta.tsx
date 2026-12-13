import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Section } from "@/components/ui/Section";
import { closingCtaContent } from "./closing-cta.content";

export function ClosingCta() {
  const { title, body, cta, micro } = closingCtaContent;

  return (
    <Section
      id="closing-cta"
      theme="night"
      className="relative overflow-hidden bg-ink px-5 pt-20 pb-[72px] text-center md:px-6 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[120px] left-1/2 h-[600px] w-[900px] -translate-x-1/2 bg-gradient-closing-cta"
      />
      <Container className="relative max-w-[760px] px-0 md:px-0">
        <RevealOnScroll>
          <h2 className="text-[36px]/[41px] font-medium tracking-beat text-balance text-white md:text-[56px]/[60px]">
            {title.lead} <span className="text-sage">{title.accent}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[540px] text-[17px]/[25px] text-balance text-white/85 md:text-[19px]/7">
            {body}
          </p>
          <div className="mt-9 flex justify-center">
            <Button
              href={cta.href}
              size="lg"
              tone="night"
              icon={<WhatsAppIcon variant="color" className="size-5" />}
              className="h-14 w-full gap-2.5 text-[17px] md:w-auto"
            >
              {cta.label}
            </Button>
          </div>
          <p className="mt-4 text-[14px] text-white/62">{micro}</p>
        </RevealOnScroll>
      </Container>
    </Section>
  );
}
