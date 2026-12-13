import Image from "next/image";
import { cn } from "@/lib/cn";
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
      className={cn(
        "flex flex-none items-center gap-18 motion-safe:animate-marquee",
        "motion-reduce:w-full motion-reduce:flex-initial motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-4",
        hidden && "motion-reduce:hidden",
      )}
    >
      {logos.map((logo) => (
        <li key={logo.src}>
          <Image
            {...logo}
            alt={hidden ? "" : logo.alt}
            sizes="152px"
            className="box-content block h-12 w-[120px] rounded-chip bg-white object-contain px-4 py-2 opacity-90 grayscale"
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
    <div className="flex w-full gap-18 overflow-hidden mask-fade-x motion-reduce:mask-none">
      <LogoRow logos={logos} />
      <LogoRow logos={logos} hidden />
    </div>
  );
}
