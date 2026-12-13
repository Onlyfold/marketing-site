import { cn } from "@/lib/cn";
import type { metaLoopContent } from "./meta-loop.content";

const OUTBOUND_ARC = "M100 180 C 190 20, 370 20, 460 180";
const INBOUND_ARC = "M460 180 C 370 340, 190 340, 100 180";
const INBOUND_FLOW = "M100 180 C 190 340, 370 340, 460 180";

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
        cx="100"
        cy="180"
        r="76"
        className="fill-white stroke-line"
        strokeWidth="1"
      />
      <circle
        cx="460"
        cy="180"
        r="76"
        className="fill-white stroke-line"
        strokeWidth="1"
      />

      <svg x="76" y="128" width="48" height="48" viewBox="0 0 24 24">
        <path
          className="fill-meta-blue"
          d="M6.9 5C4 5 2 8.6 2 12.2 2 15 3.3 17 5.6 17c1.8 0 3-1.2 4.7-4l1.2-2 .4.7c1.9 3.3 3.3 5.3 6 5.3 2.6 0 4.1-2.2 4.1-5.4C22 8 20 5 17 5c-2 0-3.5 1.5-4.9 3.6C10.6 6.4 9 5 6.9 5zm-.1 2.3c1.2 0 2.1.9 3.8 3.4l-1 1.6c-1.5 2.4-2.2 2.9-3.2 2.9-1.1 0-1.9-1-1.9-3 0-2.6 1-4.9 2.3-4.9zm10.2 0c1.6 0 2.6 2 2.6 4.6 0 2.1-.8 3-1.8 3-1.2 0-2-1-3.7-3.8l-.8-1.4c1.3-1.9 2.3-2.4 3.7-2.4z"
        />
      </svg>
      <text
        x="100"
        y="226"
        textAnchor="middle"
        className="fill-forest text-[21px] font-semibold md:text-[17px] lg:text-[21px]"
      >
        {metaLabel}
      </text>

      <image href={diagram.mark.src} x="438" y="132" width="44" height="44" />
      <text
        x="460"
        y="226"
        textAnchor="middle"
        className="fill-forest text-[21px] font-semibold md:text-[17px] lg:text-[21px]"
      >
        {brandLabel}
      </text>

      <rect
        x="195"
        y="38"
        width="170"
        height="44"
        rx="22"
        className="fill-white stroke-line"
      />
      <text
        x="280"
        y="67"
        textAnchor="middle"
        className="fill-forest text-[21px] font-semibold md:text-[16px] lg:text-[21px]"
      >
        {diagram.outbound} {diagram.arrows.outbound}
      </text>

      <rect
        x="105"
        y="278"
        width="350"
        height="44"
        rx="22"
        className="fill-white stroke-line"
      />
      <text
        x="280"
        y="307"
        textAnchor="middle"
        className="fill-green-deep text-[21px] font-semibold md:text-[16px] lg:text-[21px]"
      >
        {diagram.arrows.inbound} {diagram.inbound}
      </text>
    </svg>
  );
}
