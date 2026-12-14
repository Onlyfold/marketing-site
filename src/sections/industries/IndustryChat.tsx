import { Chip } from "@/components/ui/Chip";
import { cn } from "@/lib/cn";
import { chatTranscript } from "./chat-transcript";
import type { ChatLabels, Industry } from "./industries.types";
import type { ChatStage } from "./industry-tour";

interface IndustryChatProps {
  readonly industry: Industry;
  readonly stage: ChatStage;
  readonly labels: ChatLabels;
}

const BUBBLE =
  "max-w-[82%] rounded-message px-[11px] py-2 motion-safe:animate-chat-rise";

/**
 * The selected industry's first two minutes on WhatsApp: question, typing, answer, outcome.
 * The drawn chat is decorative; a screen-reader transcript always holds the whole exchange.
 */
export function IndustryChat({ industry, stage, labels }: IndustryChatProps) {
  return (
    <div className="max-w-[420px] flex-[1_1_380px] overflow-hidden rounded-card-lg bg-white shadow-chat-panel ring-1 ring-forest/12 ring-inset below-md:max-w-full below-md:rounded-card-md">
      <div aria-hidden="true">
        <div className="flex items-center gap-2.5 bg-wa-header px-[18px] py-3.5 text-white">
          <span className="grid size-[34px] flex-none place-items-center rounded-pill bg-sage text-[13px] font-semibold text-ink">
            {industry.initials}
          </span>
          <span>
            <span className="block text-[15px] font-semibold">
              {industry.business}
            </span>
            <span className="block text-xs opacity-80">{labels.status}</span>
          </span>
        </div>

        {/* Holds the finished chat's height from the start, so the page below never jumps as
            messages arrive; on phones that is the longest industry's chat (264px at 320px). */}
        <div className="flex min-h-[300px] flex-col gap-2.5 bg-wa-wallpaper p-[18px] text-[15px]/[21px] text-wa-ink below-md:min-h-[264px]">
          {stage.question && (
            <div className={cn(BUBBLE, "self-start bg-white")}>
              {industry.question}
              <span className="block text-right text-[11px] text-wa-time">
                {industry.askedAt}
              </span>
            </div>
          )}
          {stage.typing && (
            <div className="flex gap-1 self-end rounded-message bg-wa-bubble-out px-3 py-2.5">
              <span className="size-1.5 rounded-pill bg-wa-typing" />
              <span className="size-1.5 rounded-pill bg-wa-typing opacity-70" />
              <span className="size-1.5 rounded-pill bg-wa-typing opacity-40" />
            </div>
          )}
          {stage.answer && (
            <div className={cn(BUBBLE, "self-end bg-wa-bubble-out")}>
              {industry.answer}
              <span className="block text-right text-[11px] text-wa-time">
                {industry.answeredAt} {labels.read}
              </span>
            </div>
          )}
          {stage.outcome && (
            <Chip
              variant="done"
              tone="day"
              className="mt-auto self-center px-3.5 py-1.5 text-[13px]/[normal] motion-safe:animate-chat-rise"
            >
              {industry.outcome}
            </Chip>
          )}
        </div>
      </div>

      <p className="sr-only">{chatTranscript(industry, labels)}</p>
    </div>
  );
}
