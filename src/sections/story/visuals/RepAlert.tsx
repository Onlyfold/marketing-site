"use client";

import Image from "next/image";
import { cn } from "@/lib/cn";
import { ALERT_LOOP, alertFrame } from "../story-loops";
import { alertContent, storyMark } from "../story.content";
import { useStoryLoop } from "../use-story-loop";

const { date, clock, app, received, title, summary, actions, note } =
  alertContent;

/** Rise and buzz with a slight overshoot; fade plainly (board timing). */
const NOTIFICATION_MOTION =
  "[transition:opacity_.35s,translate_.35s_cubic-bezier(.2,.9,.25,1.2),scale_.35s_cubic-bezier(.2,.9,.25,1.2),box-shadow_.35s]";

/** Lifted above the lock screen while hidden, so it drops in. */
const HIDDEN_LIFT_PX = -44;

/**
 * Beat 3: the rep's lock screen at 9:06 with one notification. While beat 3 plays, it drops
 * in, buzzes, "Call now" rings, the rep calls, and it clears. Otherwise the notification
 * rests on "Call now".
 */
export function RepAlert() {
  const tick = useStoryLoop(3, ALERT_LOOP);
  const frame = alertFrame(tick);

  return (
    <div className="h-[600px] w-[330px] flex-none rounded-phone bg-phone-frame p-2.5 shadow-story-phone below-md:[zoom:0.82] story-pin:[zoom:1]">
      <div className="h-full overflow-hidden rounded-screen bg-forest-sunken px-3.5 pt-14 text-center text-white">
        <div className="text-[15px] opacity-75">{date}</div>
        <div className="text-[76px]/[84px] font-medium tracking-lock-clock">
          {clock}
        </div>

        <div
          className={cn(
            "mt-7 rounded-alert bg-white/92 p-3.5 text-left text-forest",
            NOTIFICATION_MOTION,
            frame.visible
              ? "scale-100 opacity-100 shadow-story-alert"
              : "scale-[0.94] opacity-0",
          )}
          style={{
            translate: `${frame.shiftX}px ${frame.visible ? 0 : HIDDEN_LIFT_PX}px`,
          }}
        >
          <div className="flex items-center gap-2 text-xs text-forest/68">
            <Image
              {...storyMark}
              alt={storyMark.alt}
              className="size-5 rounded-icon bg-ink p-[3px]"
              sizes="20px"
            />
            {app}
            <span className="ml-auto">{received}</span>
          </div>
          <div className="mt-2 text-[15px] font-semibold">{title}</div>
          <div className="mt-0.5 text-sm/[19px]">{summary}</div>
          <div className="mt-3 flex gap-2">
            <span
              className={cn(
                "flex-1 rounded-pill p-2 text-center text-[13px] font-semibold text-white transition-[background-color,box-shadow] duration-300",
                frame.calling ? "bg-green ring-4 ring-green/25" : "bg-forest",
                frame.ringing && "ring-4 ring-sage/55",
              )}
            >
              {frame.calling ? actions.calling : actions.call}
            </span>
            <span className="flex-1 rounded-pill bg-forest/8 p-2 text-center text-[13px] font-semibold">
              {actions.chat}
            </span>
          </div>
        </div>

        <div
          className={cn(
            "mt-3.5 text-xs transition-opacity duration-400",
            frame.note ? "opacity-60" : "opacity-0",
          )}
        >
          {note}
        </div>
      </div>
    </div>
  );
}
