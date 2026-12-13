import Image from "next/image";
import { cn } from "@/lib/cn";
import { StoryChip } from "../StoryChip";
import { storyTone } from "../story-tone";
import { chatContent, storyMark } from "../story.content";

const BUBBLE =
  "max-w-[82%] rounded-[10px] px-2.5 pt-[7px] pb-1.5 text-[13px]/[18px] text-wa-ink shadow-bubble";
const META = "mt-0.5 block text-right text-[10.5px]/3 text-wa-muted";

/** Beat 2: the WhatsApp chat in which Onlyfold AI qualifies Rohan, and the lead turning hot. */
export function QualifyChat() {
  const { business, status, messages, ticks, quickReplies, composer, lead } =
    chatContent;

  return (
    <div className="relative pb-6">
      <div className="w-[300px] rounded-card-lg bg-phone-frame p-2.5 shadow-float">
        <div className="flex h-[500px] flex-col overflow-hidden rounded-card bg-wa-wallpaper">
          <div className="flex items-center gap-2.5 bg-wa-header px-3.5 pt-6 pb-3 text-white">
            <span className="grid size-8 flex-none place-items-center rounded-pill bg-ink">
              <Image
                {...storyMark}
                alt={storyMark.alt}
                className="size-[18px]"
                sizes="18px"
              />
            </span>
            <div>
              <div className="text-sm/[18px] font-semibold">{business}</div>
              <div className="text-[11px]/[14px] text-white/80">{status}</div>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-1.5 p-3">
            {messages.map((message) => (
              <div
                key={message.text}
                data-story-bubble
                className={cn(
                  BUBBLE,
                  message.from === "in"
                    ? "self-start rounded-tl-sm bg-white"
                    : "self-end rounded-tr-sm bg-wa-bubble-out",
                )}
              >
                {message.text}
                <span className={META}>
                  {message.time}
                  {message.from === "out" && (
                    <>
                      {" "}
                      <b className="font-normal text-wa-tick">{ticks}</b>
                    </>
                  )}
                </span>
              </div>
            ))}
            <div
              data-story-bubble
              className="flex flex-wrap justify-end gap-1.5"
            >
              {quickReplies.map((reply) => (
                <span
                  key={reply}
                  className="rounded-pill bg-white px-2.5 py-1.5 text-xs/[14px] font-medium text-wa-header ring-1 ring-wa-header/25 ring-inset"
                >
                  {reply}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 px-2.5 pt-2 pb-3.5">
            <span className="flex h-9 flex-1 items-center rounded-pill bg-white px-3.5 text-[13px]/none text-wa-muted">
              {composer}
            </span>
            <span className="size-9 rounded-pill bg-wa-mic" />
          </div>
        </div>
      </div>

      <div
        data-story-lead-tag
        className={cn(
          "absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-pill py-1.5 pr-2 pl-1.5 whitespace-nowrap shadow-float ring-1 ring-inset",
          storyTone.card,
        )}
      >
        <span
          className={cn(
            "grid size-7 place-items-center rounded-pill text-xs/none font-semibold",
            storyTone.accentSoft,
          )}
        >
          {lead.initials}
        </span>
        <span className={cn("text-[13px]/[18px] font-medium", storyTone.text)}>
          {lead.name}
        </span>
        {lead.chips.map((chip) => (
          <StoryChip key={chip.label} status={chip} />
        ))}
      </div>
    </div>
  );
}
