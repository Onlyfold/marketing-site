import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { TrustBadge } from "@/components/ui/TrustBadge";
import { HeroIntro } from "./HeroIntro";
import { JourneyCapture } from "./JourneyCapture";
import { JourneyClose } from "./JourneyClose";
import { JourneyQualify } from "./JourneyQualify";
import { JourneyStation } from "./JourneyStation";
import { LeadJourney } from "./LeadJourney";
import { heroContent, journeyContent } from "./hero.content";

const BODIES = {
  capture: JourneyCapture,
  qualify: JourneyQualify,
  close: JourneyClose,
} as const;

/** Night hero: credentials, H1, CTAs and the live lead-journey stage. */
export function Hero() {
  const { badges, headline, description, primaryCta, secondaryCta, micro } =
    heroContent;
  const { label, live, traveller, intervalMs, clocks, stations } =
    journeyContent;

  return (
    <Section
      id="hero"
      theme="night"
      className="relative z-10 overflow-x-clip bg-ink px-5 pt-22 text-white md:px-6 md:pt-28 lg:pt-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-65 left-1/2 h-[760px] w-[1100px] -translate-x-1/2 bg-gradient-hero-glow"
      />
      <Container className="relative max-w-[1200px] px-0 md:px-0">
        <HeroIntro>
          <div className="flex flex-col items-center text-center">
            <div
              data-reveal="hero"
              className="flex flex-wrap justify-center gap-2.5"
            >
              {badges.map((kind) => (
                <TrustBadge key={kind} kind={kind} size="lg" />
              ))}
            </div>
            <h1
              data-reveal="hero"
              className="mt-7 max-w-[860px] text-hero font-medium tracking-display text-balance text-white below-md:mt-6 below-md:text-display-sm"
            >
              <span className="text-sage">{headline.highlighted}</span>
              {headline.rest}
            </h1>
            <p
              data-reveal="hero"
              className="mt-6 max-w-[600px] text-xl/[29px] text-pretty text-white/85 below-md:mt-4 below-md:text-[17px]/[25px]"
            >
              {description}
            </p>
            <div
              data-reveal="hero"
              className="mt-9 flex flex-wrap justify-center gap-3 below-md:mt-7 below-md:w-full below-md:flex-col"
            >
              <Button
                size="lg"
                href={primaryCta.href}
                icon={<WhatsAppIcon variant="color" className="size-[18px]" />}
                className="gap-2.5 px-6 text-base"
              >
                {primaryCta.label}
              </Button>
              <Button
                size="lg"
                variant="secondary"
                href={secondaryCta.href}
                className="px-6 text-base font-medium"
              >
                {secondaryCta.label}
                <span aria-hidden="true">{secondaryCta.arrow}</span>
              </Button>
            </div>
            <p data-reveal="hero" className="mt-4 text-sm text-white/62">
              {micro}
            </p>
            <LeadJourney
              label={label}
              live={live}
              traveller={traveller}
              intervalMs={intervalMs}
              clocks={clocks}
            >
              {stations.map((station, index) => {
                const Body = BODIES[station.id];
                return (
                  <JourneyStation
                    key={station.id}
                    index={index as 0 | 1 | 2}
                    tag={station.tag}
                    time={station.time}
                    title={station.title}
                  >
                    <Body />
                  </JourneyStation>
                );
              })}
            </LeadJourney>
          </div>
        </HeroIntro>
      </Container>
    </Section>
  );
}
