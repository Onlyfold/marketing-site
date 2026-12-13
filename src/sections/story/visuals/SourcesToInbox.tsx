import Image from "next/image";
import { cn } from "@/lib/cn";
import { StoryChip } from "../StoryChip";
import { storyTone } from "../story-tone";
import { sourcesContent } from "../story.content";

const { sources, lead } = sourcesContent;

/** Beat 1: every lead source feeds one CRM record, still empty and "New". */
export function SourcesToInbox() {
  return (
    <div className="flex w-full max-w-[360px] flex-col items-center">
      <ul className="grid w-full grid-cols-6 justify-items-center">
        {sources.map((source, index) => (
          <li
            key={source.label}
            className={cn(
              "grid size-10 place-items-center rounded-chip bg-white shadow-soft",
              index === 0 && "ring-2 ring-offset-0",
              index === 0 && storyTone.accentRing,
            )}
          >
            <Image
              {...source.icon}
              alt={source.icon.alt}
              className="size-[18px] object-contain"
              sizes="18px"
            />
          </li>
        ))}
      </ul>

      {/* One dashed line from each source to the record below. */}
      <svg
        viewBox="0 0 600 64"
        preserveAspectRatio="none"
        fill="none"
        className="h-16 w-full text-sage"
      >
        {sources.map((source, index) => (
          <path
            key={source.label}
            d={`M${index * 100 + 50} 0 C${index * 100 + 50} 40 300 24 300 64`}
            stroke="currentColor"
            strokeOpacity={index === 0 ? 1 : 0.4}
            strokeWidth="1.5"
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
            className="motion-safe:animate-story-dash"
          />
        ))}
      </svg>

      <div
        className={cn(
          "flex w-full flex-col gap-4 rounded-card p-6 shadow-float ring-1 ring-inset",
          storyTone.card,
        )}
      >
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "grid size-10 flex-none place-items-center rounded-pill text-sm/none font-semibold",
              storyTone.accentSoft,
            )}
          >
            {lead.initials}
          </span>
          <div className="min-w-0 flex-1">
            <div className={cn("text-lg/6 font-medium", storyTone.text)}>
              {lead.name}
            </div>
            <div className={cn("text-[13px]/[18px]", storyTone.muted)}>
              {lead.source}
            </div>
          </div>
          <StoryChip status={lead.status} />
        </div>
        <hr className={cn("h-px border-0", storyTone.rule)} />
        <dl className="grid grid-cols-2 gap-2">
          {lead.fields.map((field) => (
            <div
              key={field}
              className={cn("rounded-chip px-3 py-2.5", storyTone.sunken)}
            >
              <dt className={cn("text-[11px]/[14px]", storyTone.muted)}>
                {field}
              </dt>
              <dd
                className={cn("mt-0.5 text-sm/[18px] italic", storyTone.muted)}
              >
                {lead.pending}
              </dd>
            </div>
          ))}
        </dl>
        <div className="flex">
          <StoryChip status={lead.sync} />
        </div>
      </div>
    </div>
  );
}
