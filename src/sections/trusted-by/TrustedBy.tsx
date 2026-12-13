import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ClientLogoMarquee } from "./ClientLogoMarquee";
import { trustedByContent } from "./trusted-by.content";

/** Logo strip that continues the hero's night ground (not a landmark section, so no anchor). */
export function TrustedBy() {
  return (
    <div
      data-header-theme="night"
      className="bg-ink px-5 pb-24 md:px-6 md:pb-32"
    >
      <Container className="max-w-[1200px] px-0 md:px-0">
        <div className="flex flex-col items-center gap-6">
          <Eyebrow className="text-center text-white/62">
            {trustedByContent.label}
          </Eyebrow>
          <ClientLogoMarquee logos={trustedByContent.logos} />
        </div>
      </Container>
    </div>
  );
}
