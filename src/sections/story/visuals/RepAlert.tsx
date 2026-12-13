import Image from "next/image";
import { cn } from "@/lib/cn";
import { storyTone } from "../story-tone";
import { repAlertContent, storyMark } from "../story.content";

const ACTION =
  "inline-flex h-9 items-center rounded-pill px-4 text-[13px]/6 font-semibold";

/** Beat 3: the summary the rep gets on WhatsApp when Rohan turns hot. */
export function RepAlert() {
  const { app, title, want, summary, actions } = repAlertContent;

  return (
    <div
      className={cn(
        "flex w-full max-w-[340px] flex-col gap-3 rounded-card p-4 shadow-float ring-1 ring-inset",
        storyTone.card,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-2 text-xs/4 font-medium",
          storyTone.muted,
        )}
      >
        <span className="grid size-5 place-items-center rounded-md bg-ink">
          <Image
            {...storyMark}
            alt={storyMark.alt}
            className="size-3"
            sizes="12px"
          />
        </span>
        {app}
      </div>
      <div>
        <div
          className={cn(
            "text-[17px]/[22px] font-medium tracking-h3",
            storyTone.text,
          )}
        >
          {title}
        </div>
        <p className={cn("mt-1 text-sm/5", storyTone.body)}>{want}</p>
      </div>
      <dl className={cn("grid gap-1.5 rounded-chip p-3", storyTone.sunken)}>
        {summary.map((row) => (
          <div
            key={row.label}
            className={cn(
              "flex justify-between gap-3 text-[13px]/[18px]",
              storyTone.body,
            )}
          >
            <dt>{row.label}</dt>
            <dd className={cn("font-medium", storyTone.text)}>{row.value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex gap-2">
        <span className={cn(ACTION, storyTone.action)}>{actions.primary}</span>
        <span
          className={cn(ACTION, "ring-1 ring-inset", storyTone.actionOutline)}
        >
          {actions.secondary}
        </span>
      </div>
    </div>
  );
}
