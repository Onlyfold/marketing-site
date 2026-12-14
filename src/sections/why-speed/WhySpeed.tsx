import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpeedRace } from "./SpeedRace";
import { whySpeedContent } from "./why-speed.content";

/** Day section: the same lead on the same night, answered in 3 seconds or 14 hours. */
export function WhySpeed() {
  const { heading, race, without, withOnlyfold, stats, cta } = whySpeedContent;

  return (
    <Section
      id="why-speed"
      theme="day"
      className="bg-paper px-6 py-30 text-forest below-md:px-5 below-md:pt-16 below-md:pb-18"
    >
      <Container className="max-w-[1200px] px-0 md:px-0">
        <SectionHeading
          eyebrow={heading.eyebrow}
          title={heading.title}
          description={heading.description}
          tone="day"
          className="max-w-[820px]"
          titleClassName="max-w-[820px]"
          descriptionClassName="text-body-lg/[27px] below-md:text-body"
        />
        <RevealOnScroll>
          <SpeedRace
            race={race}
            without={without}
            withOnlyfold={withOnlyfold}
          />

          <dl className="mt-12 grid grid-cols-3 gap-5 border-t border-forest/12 pt-9 below-md:mt-9 below-md:grid-cols-1 below-md:gap-6 below-md:pt-7">
            {stats.map((stat) => (
              <div key={stat.value}>
                <dt className="text-[56px]/[60px] font-medium tracking-stat tabular-nums below-md:text-[44px]/12">
                  {stat.value}
                </dt>
                <dd className="mt-2.5 text-body/[23px] text-forest/80">
                  {stat.text}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 flex flex-wrap items-center gap-5 rounded-card-lg bg-white px-7 py-6 ring-1 ring-forest/10 ring-inset below-md:mt-9 below-md:rounded-card-md below-md:p-5">
            <div className="flex-[1_1_420px]">
              <p className="text-xl font-semibold">{cta.title}</p>
              <p className="mt-1 text-[15px] text-forest/68">
                {cta.description}
              </p>
            </div>
            <Button
              href={cta.href}
              tone="day"
              size="lg"
              icon={
                <WhatsAppIcon
                  variant="mono"
                  className="size-[18px] text-wa-green"
                />
              }
              className="flex-none gap-2.5 px-6 text-base below-md:flex-[1_1_100%]"
            >
              {cta.label}
            </Button>
          </div>
        </RevealOnScroll>
      </Container>
    </Section>
  );
}
