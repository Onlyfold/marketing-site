import { Container } from "@/components/ui/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RoiCalculatorForm } from "./RoiCalculatorForm";
import { roiCalculatorContent } from "./roi-calculator.content";

export function RoiCalculator() {
  const { heading, stats, slidersTitle, sliders, note, cta } =
    roiCalculatorContent;

  return (
    <Section
      id="roi"
      theme="day"
      className="bg-paper px-5 py-24 md:px-6 md:py-32"
    >
      <Container className="max-w-[1200px] px-0 md:px-0">
        <SectionHeading
          eyebrow={heading.eyebrow}
          title={heading.title}
          description={heading.description}
          tone="day"
        />
        <RevealOnScroll className="mt-12">
          <RoiCalculatorForm
            stats={stats}
            slidersTitle={slidersTitle}
            sliders={sliders}
            note={note}
            cta={cta}
          />
        </RevealOnScroll>
      </Container>
    </Section>
  );
}
