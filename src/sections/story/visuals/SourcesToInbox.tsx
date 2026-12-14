import Image from "next/image";
import { CheckIcon } from "@/components/icons/CheckIcon";
import { Chip } from "@/components/ui/Chip";
import { captureFieldDelay, captureSyncDelay } from "../story-loops";
import { captureContent } from "../story.content";
import type { LeadSource } from "../story.types";

const { sources, lead } = captureContent;

/** Tile row geometry (56px tiles, 28px gaps, centred in 560px); paths run tile → record. */
const ROW_WIDTH = 560;
const TILE = 56;
const GAP = 28;
const PATH_DEPTH = 96;
const firstCentre =
  (ROW_WIDTH - (sources.length * TILE + (sources.length - 1) * GAP)) / 2 +
  TILE / 2;
const middle = ROW_WIDTH / 2;

const SYNC_DELAY = captureSyncDelay(lead.fields.length);

/** One dashed path per source, from under its tile to the record's top centre. */
const paths = sources.map((source, index) => {
  const x = firstCentre + (TILE + GAP) * index;
  return {
    key: source.label,
    d: `M${x} 0 C${x} 52, ${middle} 44, ${middle} ${PATH_DEPTH}`,
  };
});

/** A source's mark: its brand image, or the website and phone marks drawn inline. */
function SourceMark({ source }: { readonly source: LeadSource }) {
  if ("icon" in source) {
    return (
      <Image
        {...source.icon}
        alt={source.icon.alt}
        style={{ width: source.icon.width, height: "auto" }}
        sizes={`${source.icon.width}px`}
      />
    );
  }

  return source.mark === "website" ? (
    <svg viewBox="0 0 24 24" className="size-7 text-source-web" fill="none">
      <path
        d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className="size-[26px] text-source-call">
      <path
        d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Beat 1: six lead sources converge on Rohan's record, which fills itself in and syncs.
 * Finished by default; while beat 1 plays (`data-playing` on its beat), dots run down the paths and
 * each field swaps "Asking…" for its answer in turn.
 */
export function SourcesToInbox() {
  return (
    <div className="flex w-full flex-col items-center">
      {/* Stacked at lg–xl the column is narrower than the row; pinned, the stage scales it. */}
      <div className="flex w-[560px] flex-none flex-col items-center lg:[zoom:0.8] xl:[zoom:1] below-md:[zoom:0.62] story-pin:[zoom:1]">
        <ul className="flex gap-7">
          {sources.map((source) => (
            <li
              key={source.label}
              className="grid size-14 flex-none place-items-center rounded-tile bg-white"
            >
              <SourceMark source={source} />
            </li>
          ))}
        </ul>
        <div className="relative mt-1 h-[100px] w-[560px]">
          <svg
            width={ROW_WIDTH}
            height="100"
            viewBox={`0 0 ${ROW_WIDTH} 100`}
            fill="none"
            className="block"
          >
            {paths.map((path) => (
              <path
                key={path.key}
                d={path.d}
                className="stroke-sage/55"
                strokeWidth="2"
                strokeDasharray="5 6"
              />
            ))}
          </svg>
          {paths.map((path, index) => (
            <span
              key={path.key}
              className="absolute top-0 left-0 size-2.5 rounded-pill bg-sage opacity-0 [offset-rotate:0deg] group-data-[playing]/beat:animate-story-travel"
              style={{
                offsetPath: `path("${path.d}")`,
                animationDelay: `${index * 0.4}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="w-[380px] max-w-full rounded-card-lg bg-white p-[22px] text-forest shadow-story-card group-data-[playing]/beat:animate-story-in below-md:w-full story-pin:w-[380px]">
        <div className="flex items-center gap-3">
          <span className="grid size-11 flex-none place-items-center rounded-pill bg-forest font-semibold text-sage">
            {lead.initials}
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[17px] font-semibold">{lead.name}</div>
            <div className="text-[13px] text-forest/68">{lead.source}</div>
          </div>
          <Chip variant={lead.status.variant} tone="day">
            {lead.status.label}
          </Chip>
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-2">
          {lead.fields.map((field, index) => {
            const delay = { animationDelay: `${captureFieldDelay(index)}s` };
            return (
              <div
                key={field.label}
                className="rounded-lg bg-paper px-3 py-2.5"
              >
                <dt className="text-xs text-forest/68">{field.label}</dt>
                <dd className="relative h-[22px] text-[15px] font-semibold">
                  <span
                    className="absolute font-medium text-forest/45 opacity-0 group-data-[playing]/beat:animate-story-ask"
                    style={delay}
                  >
                    {lead.pending}
                  </span>
                  <span
                    className="absolute group-data-[playing]/beat:animate-story-answer"
                    style={delay}
                  >
                    {field.value}
                  </span>
                </dd>
              </div>
            );
          })}
        </dl>
        <div
          className="mt-3.5 flex items-center gap-2 rounded-lg bg-mint px-3 py-2.5 text-sm font-semibold text-mint-ink group-data-[playing]/beat:animate-story-in"
          style={{ animationDelay: `${SYNC_DELAY}s` }}
        >
          <CheckIcon className="size-4 flex-none" />
          {lead.sync.label}
          <span className="ml-auto text-xs font-medium">{lead.sync.time}</span>
        </div>
      </div>
    </div>
  );
}
