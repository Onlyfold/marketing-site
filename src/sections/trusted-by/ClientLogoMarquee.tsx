import Image from "next/image";
import type { ImageAsset } from "@/types/content";

function LogoRow({
  logos,
  hidden = false,
}: {
  readonly logos: readonly ImageAsset[];
  readonly hidden?: boolean;
}) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className={`flex flex-none items-center gap-18 motion-safe:animate-marquee motion-reduce:flex-wrap motion-reduce:justify-center ${hidden ? "motion-reduce:hidden" : ""}`}
    >
      {logos.map((logo) => (
        <li key={logo.src}>
          <Image
            {...logo}
            alt={hidden ? "" : logo.alt}
            sizes="152px"
            className="box-content h-12 w-[120px] rounded-chip bg-white object-contain px-4 py-2 opacity-90 grayscale"
          />
        </li>
      ))}
    </ul>
  );
}

/** Infinite CSS marquee: the row is rendered twice (the copy is hidden from assistive tech) so the loop is seamless. */
export function ClientLogoMarquee({
  logos,
}: {
  readonly logos: readonly ImageAsset[];
}) {
  return (
    <div className="flex w-full gap-18 overflow-hidden mask-fade-x motion-reduce:justify-center">
      <LogoRow logos={logos} />
      <LogoRow logos={logos} hidden />
    </div>
  );
}
