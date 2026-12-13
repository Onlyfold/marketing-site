import { Container } from "@/components/ui/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { industriesContent } from "./industries.content";
import { IndustryTour } from "./IndustryTour";

/** Day section: eight industry cards that tour themselves, driving a WhatsApp chat beside them. */
export function Industries() {
  const {
    eyebrow,
    title,
    description,
    pickerLabel,
    notListed,
    chat,
    industries,
  } = industriesContent;

  return (
    <Section
      id="industries"
      theme="day"
      className="overflow-hidden bg-mist px-6 py-30 text-forest below-md:px-5 below-md:pt-16 below-md:pb-18"
    >
      <Container className="max-w-[1200px] px-0 md:px-0">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          tone="day"
          eyebrowClassName="tracking-eyebrow-wide"
          titleClassName="max-w-[720px]"
          descriptionClassName="max-w-[600px] text-body-lg/[27px] below-md:text-body"
        />
        <RevealOnScroll>
          <IndustryTour
            industries={industries}
            pickerLabel={pickerLabel}
            chat={chat}
            notListed={notListed}
          />
        </RevealOnScroll>
      </Container>
    </Section>
  );
}
