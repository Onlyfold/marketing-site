import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StoryScroller } from "./StoryScroller";
import { StoryStage } from "./StoryStage";
import { storyContent } from "./story.content";

/** "Meet Rohan": one lead followed from ad click to closed, in four beats. */
export function Story() {
  const { heading } = storyContent;

  return (
    <Section
      id="story"
      theme="night"
      className="relative overflow-x-clip bg-ink pb-32 below-md:pb-24 story-pin:pb-0"
    >
      <Container className="max-w-[1200px] px-5 md:px-6">
        <SectionHeading
          tone="night"
          eyebrow={heading.eyebrow}
          title={heading.title}
          description={heading.description}
        />
      </Container>
      <StoryScroller>
        <StoryStage />
      </StoryScroller>
    </Section>
  );
}
