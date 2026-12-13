import { Container } from "@/components/ui/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TrustBadge } from "@/components/ui/TrustBadge";
import { BenefitList } from "./BenefitList";
import { MetaCompare } from "./MetaCompare";
import { metaLoopContent } from "./meta-loop.content";

/** Day section: why reporting sales to Meta finds buyers, with a before/after panel. */
export function MetaLoop() {
  const { badge, eyebrow, title, description, benefits, compare } =
    metaLoopContent;

  return (
    <Section
      id="meta-loop"
      theme="day"
      className="bg-white px-6 py-30 text-forest below-md:px-5 below-md:pt-16 below-md:pb-18"
    >
      <Container className="grid max-w-[1200px] items-center gap-16 px-0 md:px-0 lg:grid-cols-[5fr_6fr] below-md:gap-8">
        <div>
          <RevealOnScroll>
            <TrustBadge kind={badge} tone="day" size="md" />
          </RevealOnScroll>
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
            tone="day"
            className="mt-5"
            titleClassName="text-h2/[54px]"
            descriptionClassName="mt-1.5 text-body-lg/[27px] below-md:text-body"
          />
          <RevealOnScroll>
            <BenefitList benefits={benefits} />
          </RevealOnScroll>
        </div>
        <RevealOnScroll>
          <MetaCompare compare={compare} />
        </RevealOnScroll>
      </Container>
    </Section>
  );
}
