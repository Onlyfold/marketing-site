import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { TrustBadge } from "@/components/ui/TrustBadge";
import { FollowUpCard } from "./cards/FollowUpCard";
import { LeadInboxCard } from "./cards/LeadInboxCard";
import { QualifiedChatCard } from "./cards/QualifiedChatCard";
import { HeroIntro } from "./HeroIntro";
import { heroContent } from "./hero.content";

/** Problem-first hero on the night ground: credentials, H1, CTAs and three product cards. */
export function Hero() {
  const { badges, headline, description, primaryCta, secondaryCta } =
    heroContent;

  return (
    <Section
      id="hero"
      theme="night"
      className="relative overflow-hidden bg-ink bg-gradient-hero px-5 pt-14 pb-24 md:px-6 md:pt-[72px]"
    >
      <Container className="max-w-[1200px] px-0 md:px-0">
        <HeroIntro>
          <div className="mx-auto flex max-w-[880px] flex-col items-center gap-6 text-center">
            <div
              data-reveal="hero"
              className="flex flex-wrap justify-center gap-2"
            >
              {badges.map((kind) => (
                <TrustBadge key={kind} kind={kind} />
              ))}
            </div>
            <h1
              data-reveal="hero"
              className="max-w-[820px] text-display font-medium tracking-display text-balance text-white below-md:text-display-sm"
            >
              <span className="text-sage">{headline.highlighted}</span>
              {headline.rest}
            </h1>
            <p
              data-reveal="hero"
              className="max-w-[560px] text-body-lg text-white/85"
            >
              {description}
            </p>
            <div
              data-reveal="hero"
              className="flex flex-wrap items-center justify-center gap-6"
            >
              <Button
                size="lg"
                href={primaryCta.href}
                icon={<WhatsAppIcon className="size-4" />}
              >
                {primaryCta.label}
              </Button>
              <Button variant="link" href={secondaryCta.href}>
                {secondaryCta.label}
              </Button>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 below-lg:grid-cols-2 below-md:grid-cols-1">
            <LeadInboxCard />
            <QualifiedChatCard />
            <FollowUpCard />
          </div>
        </HeroIntro>
      </Container>
    </Section>
  );
}
