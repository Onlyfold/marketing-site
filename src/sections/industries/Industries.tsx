import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Section } from "@/components/ui/Section";
import { industriesContent } from "./industries.content";

/** Centred row of industry chips on the mist ground the story ends on. No h2: the title is a label. */
export function Industries() {
  const { title, industries } = industriesContent;

  return (
    <Section
      id="industries"
      theme="day"
      className="bg-mist px-5 pt-8 pb-24 md:px-6 md:pb-32"
    >
      <Container className="px-0 md:px-0">
        <RevealOnScroll className="flex flex-col items-center gap-6">
          <Eyebrow tone="day" className="text-center">
            {title}
          </Eyebrow>
          <ul className="mx-auto flex max-w-[820px] flex-wrap justify-center gap-2">
            {industries.map((industry) => (
              <li key={industry}>
                <Chip variant="industry" tone="day">
                  {industry}
                </Chip>
              </li>
            ))}
          </ul>
        </RevealOnScroll>
      </Container>
    </Section>
  );
}
