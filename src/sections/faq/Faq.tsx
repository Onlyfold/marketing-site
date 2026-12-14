import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Section } from "@/components/ui/Section";
import { FaqList } from "./FaqList";
import { faqContent } from "./faq.content";

export function Faq() {
  const { heading, items } = faqContent;

  return (
    <Section
      id="faq"
      theme="day"
      className="bg-mist px-5 pt-16 pb-[72px] md:px-6 md:py-[120px]"
    >
      <Container className="grid max-w-[1200px] items-start gap-6 px-0 md:px-0 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <RevealOnScroll>
          <Eyebrow tone="day">{heading.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-h2-sm font-medium tracking-h2 text-forest md:text-[48px]/[54px]">
            {heading.title}
          </h2>
          <p className="mt-4 text-[17px]/[25px] text-forest/80">
            {heading.description}
          </p>
        </RevealOnScroll>
        <RevealOnScroll>
          <FaqList items={items} />
        </RevealOnScroll>
      </Container>
    </Section>
  );
}
