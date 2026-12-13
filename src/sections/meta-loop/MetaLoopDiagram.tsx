import { cn } from "@/lib/cn";
import type { metaLoopContent } from "./meta-loop.content";

const OUTBOUND_ARC = "M120 180 C 200 40, 360 40, 440 180";
const INBOUND_ARC = "M440 180 C 360 320, 200 320, 120 180";
const INBOUND_FLOW = "M120 180 C 200 320, 360 320, 440 180";

const FLOW =
  "fill-none stroke-green stroke-[2.5] [stroke-dasharray:6_14] [stroke-linecap:round] motion-safe:animate-dash-flow";

interface MetaLoopDiagramProps {
  readonly diagram: (typeof metaLoopContent)["diagram"];
}

/** Meta sends leads to Onlyfold AI (top arc); Onlyfold AI sends outcomes back (bottom arc). Static under reduced motion. */
export function MetaLoopDiagram({ diagram }: MetaLoopDiagramProps) {
  const [metaLabel, brandLabel] = diagram.nodes;

  return (
    <svg
      role="img"
      aria-label={diagram.label}
      viewBox="0 0 560 360"
      className="h-auto w-full max-w-[560px] overflow-visible"
    >
      <path d={OUTBOUND_ARC} className="fill-none stroke-forest/20 stroke-2" />
      <path d={OUTBOUND_ARC} className={FLOW} />
      <path d={INBOUND_ARC} className="fill-none stroke-forest/20 stroke-2" />
      <path
        d={INBOUND_FLOW}
        className={cn(FLOW, "[animation-direction:reverse]")}
      />

      <circle
        cx="120"
        cy="180"
        r="62"
        className="fill-white stroke-line"
        strokeWidth="1"
      />
      <circle
        cx="440"
        cy="180"
        r="62"
        className="fill-white stroke-line"
        strokeWidth="1"
      />

      <svg x="96" y="142" width="48" height="48" viewBox="0 0 24 24">
        <path
          className="fill-meta-blue"
          d="M6.9 5C4 5 2 8.6 2 12.2 2 15 3.3 17 5.6 17c1.8 0 3-1.2 4.7-4l1.2-2 .4.7c1.9 3.3 3.3 5.3 6 5.3 2.6 0 4.1-2.2 4.1-5.4C22 8 20 5 17 5c-2 0-3.5 1.5-4.9 3.6C10.6 6.4 9 5 6.9 5zm-.1 2.3c1.2 0 2.1.9 3.8 3.4l-1 1.6c-1.5 2.4-2.2 2.9-3.2 2.9-1.1 0-1.9-1-1.9-3 0-2.6 1-4.9 2.3-4.9zm10.2 0c1.6 0 2.6 2 2.6 4.6 0 2.1-.8 3-1.8 3-1.2 0-2-1-3.7-3.8l-.8-1.4c1.3-1.9 2.3-2.4 3.7-2.4z"
        />
      </svg>
      <text
        x="120"
        y="222"
        textAnchor="middle"
        className="fill-forest text-[16px] font-semibold"
      >
        {metaLabel}
      </text>

      <image href={diagram.mark.src} x="418" y="146" width="44" height="44" />
      <text
        x="440"
        y="222"
        textAnchor="middle"
        className="fill-forest text-[16px] font-semibold"
      >
        {brandLabel}
      </text>

      <rect
        x="214"
        y="48"
        width="132"
        height="36"
        rx="18"
        className="fill-white stroke-line"
      />
      <text
        x="280"
        y="71"
        textAnchor="middle"
        className="fill-forest text-[15px] font-semibold"
      >
        {diagram.outbound} {diagram.arrows.outbound}
      </text>

      <rect
        x="140"
        y="276"
        width="280"
        height="36"
        rx="18"
        className="fill-white stroke-line"
      />
      <text
        x="280"
        y="299"
        textAnchor="middle"
        className="fill-green-deep text-[15px] font-semibold"
      >
        {diagram.arrows.inbound} {diagram.inbound}
      </text>
    </svg>
  );
}
