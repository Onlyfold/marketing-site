import Image from "next/image";
import { CheckIcon } from "@/components/icons/CheckIcon";
import { Chip } from "@/components/ui/Chip";
import { journeyContent } from "./hero.content";

const { capture } = journeyContent;

/** Capture station body: the new lead's row and the instant reply. */
export function JourneyCapture() {
  return (
    <>
      <div className="flex items-center gap-2.5 rounded-lg bg-forest-sunken p-3 motion-safe:animate-rise">
        <Image
          src={capture.source.src}
          alt=""
          width={capture.source.width}
          height={capture.source.height}
          sizes="28px"
          className="size-7 rounded-md bg-white p-1"
        />
        <div className="flex-1">
          <div className="text-sm font-medium">{capture.name}</div>
          <div className="text-xs text-white/62">{capture.detail}</div>
        </div>
        <Chip variant="accent" className="font-normal">
          {capture.status}
        </Chip>
      </div>
      <div className="flex items-center gap-1.5 text-label text-sage [animation-delay:350ms] motion-safe:animate-rise">
        <CheckIcon className="size-3.5" />
        {capture.reply}
      </div>
    </>
  );
}
