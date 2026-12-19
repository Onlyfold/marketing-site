"use client";

import { Chip } from "@/components/ui/Chip";
import { cn } from "@/lib/cn";
import { CHAT_LOOP, chatFrame } from "../story-loops";
import { chatContent } from "../story.content";
import { useStoryLoop } from "../use-story-loop";

const { business, businessInitials, status, messages, chips } = chatContent;

const SIDE = {
  in: "self-start bg-white",
  out: "self-end bg-wa-bubble-out",
} as const;

/**
 * Beat 2: the WhatsApp chat in which Onlyfold AI qualifies Rohan. While beat 2 plays, each
 * message is typed, then lands; the "Hot lead" and "Qualified" chips follow, hold, and the
 * chat restarts. Otherwise it shows the whole chat with both chips.
 */
export function QualifyChat() {
  const tick = useStoryLoop(2, CHAT_LOOP);
  const frame = chatFrame(tick, messages);
  const playing = tick !== null;

  return (
    <div className="h-[600px] w-[330px] flex-none rounded-phone bg-phone-frame p-2.5 shadow-story-phone below-md:[zoom:0.82] story-pin:[zoom:1]">
      <div className="flex h-full flex-col overflow-hidden rounded-screen bg-wa-wallpaper">
        <div className="flex items-center gap-2.5 bg-wa-header px-4 pt-9 pb-3 text-white">
          <span className="grid size-[34px] flex-none place-items-center rounded-pill bg-sage text-[13px] font-semibold text-ink">
            {businessInitials}
          </span>
          <span>
            <span className="block text-[15px] font-semibold">{business}</span>
            <span className="block text-[11px] opacity-80">{status}</span>
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-2 p-3.5 text-sm/[19px] text-wa-ink">
          {messages.slice(0, frame.shown).map((message) => (
            <div
              key={message.text}
              className={cn(
                "max-w-[80%] rounded-bubble px-2.5 py-[7px]",
                SIDE[message.from],
                message.from === "in"
                  ? "origin-bottom-left"
                  : "origin-bottom-right",
                playing && "animate-story-pop",
              )}
            >
              {message.text}
            </div>
          ))}

          {frame.typing && (
            <div
              className={cn(
                "flex gap-1 rounded-bubble px-3 py-[9px]",
                SIDE[frame.typing],
              )}
            >
              <span className="size-1.5 rounded-pill bg-wa-typing" />
              <span className="size-1.5 rounded-pill bg-wa-typing opacity-70" />
              <span className="size-1.5 rounded-pill bg-wa-typing opacity-40" />
            </div>
          )}

          <div
            className={cn(
              "mt-auto flex gap-1.5 self-center transition-[opacity,translate] duration-400",
              frame.chips ? "opacity-100" : "translate-y-2 opacity-0",
            )}
          >
            {chips.map((chip) => (
              <Chip
                key={chip.label}
                variant={chip.variant}
                className="py-[5px]"
              >
                {chip.label}
              </Chip>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
