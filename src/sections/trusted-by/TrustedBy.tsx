import { Eyebrow } from "@/components/ui/Eyebrow";
import { ClientLogoMarquee } from "./ClientLogoMarquee";
import { trustedByContent } from "./trusted-by.content";

/** Logo strip that continues the hero's night ground (a labelled region with no nav anchor). */
export function TrustedBy() {
  return (
    <section
      aria-label={trustedByContent.regionLabel}
      data-header-theme="night"
      className="flex flex-col items-center gap-10 bg-ink px-5 pt-22.5 pb-14 below-md:gap-7 below-md:px-0 below-md:pt-14 below-md:pb-16"
    >
      <Eyebrow className="text-center leading-[19px] below-md:text-xs">
        {trustedByContent.label}
      </Eyebrow>
      <ClientLogoMarquee clients={trustedByContent.clients} />
    </section>
  );
}
