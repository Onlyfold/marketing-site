import { Container } from "@/components/ui/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TrustBadge } from "@/components/ui/TrustBadge";
import { BenefitList } from "./BenefitList";
import { MetaLoopDiagram } from "./MetaLoopDiagram";
import { metaLoopContent } from "./meta-loop.content";

export function MetaLoop() {
  const { eyebrow, title, body, badge, diagram, benefits } = metaLoopContent;

  return (
    <Section
      id="meta-loop"
      theme="day"
      className="bg-white px-5 py-24 md:px-6 md:py-32"
    >
      <Container className="grid max-w-[1200px] items-center gap-16 px-0 md:px-0 lg:grid-cols-2">
        <div className="grid gap-10">
          <div className="grid justify-items-start gap-4">
            <TrustBadge kind={badge} tone="day" />
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              description={body}
              tone="day"
            />
          </div>
          <BenefitList benefits={benefits} />
        </div>

        <RevealOnScroll variant="scale-up" className="grid place-items-center">
          <MetaLoopDiagram diagram={diagram} />
        </RevealOnScroll>
      </Container>
    </Section>
  );
}
