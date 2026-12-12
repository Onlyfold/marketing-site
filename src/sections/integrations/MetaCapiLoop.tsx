import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { MetaCapiLoopContent } from "./integrations.content";

interface ConduitConfig {
  readonly pathD: string;
  readonly glowClass: string;
  readonly arrowClass: string;
  readonly arrowPath: string;
  readonly pillSurfaceClass: string;
  readonly pillIconBgClass: string;
  readonly pillTextClass: string;
}

const CONDUIT_VARIANTS = {
  outbound: {
    pathD: "M 0 58 L 0 41 Q 0 29 12 29 L 288 29 Q 300 29 300 41 L 300 54",
    glowClass: "top-[23px] -left-[5px] below-xs:top-[20px]",
    arrowClass: "-right-[7px] bottom-0",
    arrowPath: "M 3 5 L 7 11 L 11 5",
    pillSurfaceClass: "bg-capi-leads-surface",
    pillIconBgClass: "bg-capi-leads-ink",
    pillTextClass: "text-core-navy",
  },
  inbound: {
    pathD: "M 300 0 L 300 17 Q 300 29 288 29 L 12 29 Q 0 29 0 17 L 0 4",
    glowClass: "-right-[5px] bottom-[23px] below-xs:bottom-[20px]",
    arrowClass: "top-0 -left-[7px]",
    arrowPath: "M 3 9 L 7 3 L 11 9",
    pillSurfaceClass: "bg-capi-data-surface",
    pillIconBgClass: "bg-capi-data-ink",
    pillTextClass: "text-capi-data-ink",
  },
} as const satisfies Record<"outbound" | "inbound", ConduitConfig>;

function ConduitConnector({
  direction,
  label,
  icon,
}: {
  readonly direction: keyof typeof CONDUIT_VARIANTS;
  readonly label: string;
  readonly icon: ReactNode;
}) {
  const cfg = CONDUIT_VARIANTS[direction];

  return (
    <div className="relative h-[58px] w-full below-xs:h-[52px]">
      <div className="relative mx-[78px] h-full below-xs:mx-[62px]">
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute h-3 w-3 rounded-full bg-white/80 blur-[4px]",
            cfg.glowClass,
          )}
        />

        <svg
          aria-hidden="true"
          className="h-full w-full overflow-visible"
          viewBox="0 0 300 58"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d={cfg.pathD}
            stroke="var(--color-capi-line)"
            strokeOpacity="0.65"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
          />
          <path
            d={cfg.pathD}
            pathLength={100}
            stroke="var(--color-white)"
            strokeOpacity="0.95"
            strokeWidth="2.2"
            strokeDasharray="16 84"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            className="capi-flow-pulse animate-capi-flow"
          />
        </svg>

        <svg
          aria-hidden="true"
          className={cn("absolute h-3.5 w-3.5 text-capi-line", cfg.arrowClass)}
          viewBox="0 0 14 14"
          fill="none"
        >
          <path
            d={cfg.arrowPath}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div
          className={cn(
            "absolute top-1/2 left-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-pill px-4 py-1.5 whitespace-nowrap shadow-capi-pill below-xs:gap-1.5 below-xs:px-3 below-xs:py-1",
            cfg.pillSurfaceClass,
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white below-xs:h-4 below-xs:w-4",
              cfg.pillIconBgClass,
            )}
          >
            {icon}
          </span>
          <span
            className={cn(
              "text-sm font-semibold tracking-tight below-xs:text-xs",
              cfg.pillTextClass,
            )}
          >
            {label}
          </span>
        </div>
      </div>
    </div>
  );
}

/** Closed-loop architecture visual: Meta leads flow into Onlyfold AI, verified conversion signals flow back to Meta CAPI. */
export function MetaCapiLoop({
  ariaLabel,
  topBadge,
  leftNodeLabel,
  rightNodeLabel,
  outboundPill,
  inboundPill,
  headline,
  trustSignals,
}: MetaCapiLoopContent) {
  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className="relative mx-auto flex w-full max-w-[460px] flex-col items-center select-none"
    >
      {/* Centered Cobalt Glow Halo behind the loop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[45%] left-1/2 -z-10 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-meta-blue/30 blur-3xl below-xs:h-[250px] below-xs:w-[250px]"
      />

      {/* Top Status Pill */}
      <div className="mb-4 rounded-pill border border-white/25 bg-white/10 px-6 py-2 text-[13px] font-medium tracking-wide text-white/95 shadow-capi-pill backdrop-blur-xs below-xs:mb-3 below-xs:px-4 below-xs:py-1.5 below-xs:text-xs">
        {topBadge}
      </div>

      {/* Top Loop: Meta -> Leads -> Onlyfold AI */}
      <ConduitConnector
        direction="outbound"
        label={outboundPill}
        icon={
          <svg className="h-3 w-3 fill-current" viewBox="0 0 20 20">
            <path d="M10 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-7 9a7 7 0 1 1 14 0H3Z" />
          </svg>
        }
      />

      {/* Middle Node Row: Meta Card | Sync Bolt | Onlyfold AI Card */}
      <div className="relative flex w-full items-center justify-between">
        <div className="relative z-10 flex h-[156px] w-[156px] shrink-0 items-center justify-center rounded-[26px] border border-white/30 bg-white/12 p-2 shadow-capi-card backdrop-blur-xs below-xs:h-[124px] below-xs:w-[124px] below-xs:rounded-[22px] below-xs:p-1.5">
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 rounded-[18px] bg-white px-3 py-3 text-core-navy below-xs:gap-1 below-xs:rounded-[16px]">
            <svg
              aria-hidden="true"
              className="h-[52px] w-[80px] shrink-0 below-xs:h-[40px] below-xs:w-[62px]"
              viewBox="0 0 120 78"
              fill="none"
            >
              <defs>
                <linearGradient
                  id="metaInfinityBase"
                  x1="12"
                  y1="14"
                  x2="108"
                  y2="64"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="var(--color-meta-blue)" />
                  <stop offset="60%" stopColor="var(--color-meta-blue)" />
                  <stop offset="100%" stopColor="var(--color-meta-blue-dark)" />
                </linearGradient>
                <linearGradient
                  id="metaInfinityOverlap"
                  x1="44"
                  y1="18"
                  x2="76"
                  y2="60"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="var(--color-meta-blue-dark)" />
                  <stop offset="50%" stopColor="var(--color-meta-blue)" />
                  <stop offset="100%" stopColor="var(--color-meta-blue)" />
                </linearGradient>
              </defs>
              <path
                d="M 36 13 C 48 13, 55 25, 60 39 C 65 53, 75 65, 89 65 C 104 65, 109 54, 109 42 C 109 25, 98 13, 84 13 C 72 13, 65 25, 60 39 C 55 53, 45 65, 31 65 C 16 65, 11 54, 11 42 C 11 25, 22 13, 36 13 Z"
                stroke="url(#metaInfinityBase)"
                strokeWidth="11.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 46 18 C 53 23, 57 31, 60 39 C 63 47, 68 56, 76 61"
                stroke="url(#metaInfinityOverlap)"
                strokeWidth="11.5"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-[19px] leading-none font-bold tracking-tight text-core-navy below-xs:text-base">
              {leftNodeLabel}
            </span>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 z-20 flex h-13 w-13 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-meta-blue text-white shadow-capi-bolt below-xs:h-10 below-xs:w-10"
        >
          <svg
            className="h-6 w-6 fill-current below-xs:h-5 below-xs:w-5"
            viewBox="0 0 24 24"
          >
            <path d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z" />
          </svg>
        </div>

        <div className="relative z-10 flex h-[156px] w-[156px] shrink-0 items-center justify-center rounded-[26px] border border-white/30 bg-white/12 p-2 shadow-capi-card backdrop-blur-xs below-xs:h-[124px] below-xs:w-[124px] below-xs:rounded-[22px] below-xs:p-1.5">
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-[18px] bg-gradient-capi-onlyfold px-3 py-3 text-white below-xs:gap-1.5 below-xs:rounded-[16px]">
            <svg
              aria-hidden="true"
              className="h-[58px] w-[58px] shrink-0 drop-shadow-sm below-xs:h-[44px] below-xs:w-[44px]"
              viewBox="0 0 202 202"
              fill="none"
            >
              <path
                d="M80.6302 2.90245C98.2799 2.90245 114.865 7.44935 129.29 15.4258C129.339 15.4508 129.389 15.474 129.439 15.4992C148.726 25.3866 161.574 44.4974 163.449 66.0905C165.45 89.1279 165.45 112.295 163.449 135.332C161.574 156.925 148.726 176.036 129.439 185.924C126.252 187.557 122.959 188.896 119.599 189.953C119.996 189.958 120.394 189.963 120.792 189.963C121.272 189.963 121.751 189.96 122.23 189.952C149.808 189.53 174.934 174.14 188.488 150.118C196.752 135.471 201.455 118.548 201.422 100.522C201.32 44.8713 156.362 -0.000301019 100.711 1.51453e-09C92.2725 1.51453e-09 84.0787 1.04393 76.2458 2.99876C77.6998 2.93675 79.1609 2.90245 80.6302 2.90245Z"
                fill="var(--color-white)"
                fillOpacity="0.96"
              />
              <path
                d="M120.792 198.528C103.082 198.528 86.4432 193.951 71.984 185.924C52.6964 176.037 39.8489 156.926 37.9735 135.333C35.9727 112.295 35.9727 89.128 37.9735 66.0909C39.8489 44.4981 52.6964 25.387 71.984 15.4996C75.1637 13.8696 78.449 12.5334 81.8 11.478C81.4105 11.4732 81.0213 11.4675 80.6305 11.4675C80.1486 11.4675 79.6673 11.4711 79.1871 11.4786C51.604 11.9025 26.4734 27.2969 12.9232 51.3262C4.67106 65.9603 -0.0272737 82.8644 0.000119116 100.869C0.0853079 156.525 45.0556 201.423 100.712 201.423C109.137 201.423 117.317 200.382 125.139 198.434C123.698 198.495 122.249 198.528 120.792 198.528Z"
                fill="var(--color-white)"
                fillOpacity="0.72"
              />
            </svg>
            <span className="text-[15px] leading-none font-bold tracking-tight text-white drop-shadow-[0_1px_2px_rgb(25_24_65/0.45)] below-xs:text-xs">
              {rightNodeLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Loop: Onlyfold AI -> Conversion Data -> Meta */}
      <ConduitConnector
        direction="inbound"
        label={inboundPill}
        icon={
          <svg
            className="h-3 w-3"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m20 20-4.2-4.2" />
            <path d="M8.5 12V9.5M10.5 12V8M12.5 12v-1.5" />
          </svg>
        }
      />

      {/* Diagram Caption & Micro Trust Strip */}
      <p className="mt-6 text-center text-[22px] leading-tight font-extrabold tracking-headline text-white below-xs:mt-5 below-xs:text-lg">
        {headline.prefix} <span aria-hidden="true">{headline.heartSymbol}</span>
        <span className="sr-only">{headline.heartAlt}</span> {headline.suffix}
      </p>

      <div className="mt-3 flex items-center justify-center gap-4 text-sm font-medium text-white/85 below-xs:gap-3 below-xs:text-xs">
        <span className="inline-flex items-center gap-1.5">
          <svg
            aria-hidden="true"
            className="h-4 w-4 text-capi-line"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M13 2 4.5 13.5H12L11 22l8.5-11.5H12L13 2Z" />
          </svg>
          {trustSignals[0]}
        </span>
        <span aria-hidden="true" className="h-3.5 w-px bg-white/30" />
        <span className="inline-flex items-center gap-1.5">
          <svg
            aria-hidden="true"
            className="h-4 w-4 text-capi-line"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="m5.6 5.6 12.8 12.8" />
          </svg>
          {trustSignals[1]}
        </span>
      </div>
    </div>
  );
}
