import { Container } from "@/components/ui/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordionItem } from "./FaqAccordionItem";
import { faqContent } from "./faq.content";

export function Faq() {
  const { heading, items } = faqContent;

  return (
    <Section
      id="faq"
      theme="day"
      className="bg-mist px-5 py-24 md:px-6 md:py-32"
    >
      <Container className="px-0 md:px-0">
        <SectionHeading
          align="center"
          eyebrow={heading.eyebrow}
          title={heading.title}
          tone="day"
        />
        <RevealOnScroll className="mt-10 md:mt-14">
          <ul className="mx-auto grid max-w-[820px] gap-3">
            {items.map((item, index) => (
              <FaqAccordionItem
                key={item.question}
                {...item}
                defaultOpen={index === 0}
              />
            ))}
          </ul>
        </RevealOnScroll>
      </Container>
    </Section>
  );
}
