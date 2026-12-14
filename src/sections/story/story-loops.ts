/*
 * Frames of the two looping visuals, as pure functions of a tick. A `null` tick is the
 * finished state: shown when the story is stacked, with reduced motion, without scripts,
 * and as the server's first render.
 */

/** Beat 2: one tick every 800ms; first message, typing, four more, chips, a ~4s hold, restart. */
export const CHAT_LOOP = { ticks: 11, intervalMs: 800 } as const;

/** Beat 3: one tick every 650ms; drop in, buzz, ring, call, clear, restart. */
export const ALERT_LOOP = { ticks: 14, intervalMs: 650 } as const;

/** Beat 1's fill (seconds, CSS delays): fields start asking 0.4s apart, each 2.2s swap. */
const FIELD_FIRST_S = 0.6;
const FIELD_STAGGER_S = 0.4;
const FIELD_SWAP_S = 2.2;
/** Share of the swap by which the answer is fully in (`story-answer` keyframes: 60%). */
const ANSWERED_SHARE = 0.6;
const SYNC_AFTER_S = 0.4;

/** When field `index` starts its "Asking…" → answer swap. */
export function captureFieldDelay(index: number): number {
  return FIELD_FIRST_S + index * FIELD_STAGGER_S;
}

/** When field `index`'s answer is fully shown. */
export function captureFieldAnswered(index: number): number {
  return captureFieldDelay(index) + FIELD_SWAP_S * ANSWERED_SHARE;
}

/** "Synced to CRM" rises 0.4s after the last of `fields` answers lands. */
export function captureSyncDelay(fields: number): number {
  return captureFieldAnswered(fields - 1) + SYNC_AFTER_S;
}

/** First tick at which the "Hot lead" and "Qualified" chips show. */
const CHIPS_FROM = 6;

/** Sideways offset (px) of the buzzing notification, by tick; it rests at 0 after. */
const BUZZ_PX = [0, 0, -4, 4, -2, 0] as const;

export interface ChatFrame {
  /** How many messages have landed. */
  readonly shown: number;
  /** Whose typing dots show under them, if anyone's. */
  readonly typing: "in" | "out" | null;
  readonly chips: boolean;
}

/**
 * The chat at `tick`: Rohan's opening message is always there (he wrote first, from the ad),
 * then typing, then one message per tick.
 */
export function chatFrame(
  tick: number | null,
  messages: readonly { readonly from: "in" | "out" }[],
): ChatFrame {
  const total = messages.length;
  if (tick === null) return { shown: total, typing: null, chips: true };

  const shown = Math.min(total, Math.max(1, tick));
  const typing = tick >= 1 ? (messages[shown]?.from ?? null) : null;
  return { shown, typing, chips: tick >= CHIPS_FROM };
}

export interface AlertFrame {
  readonly visible: boolean;
  /** Buzz offset in px. */
  readonly shiftX: number;
  /** "Call now" rings, cueing the tap. */
  readonly ringing: boolean;
  /** The button reads "Calling Rohan…". */
  readonly calling: boolean;
  /** "Only hot leads reach Neha" shows. */
  readonly note: boolean;
}

/** The lock screen at `tick`: hidden at 0 and 13, buzzing 2–4, ringing 5–6, calling 7–12. */
export function alertFrame(tick: number | null): AlertFrame {
  if (tick === null) {
    return {
      visible: true,
      shiftX: 0,
      ringing: false,
      calling: false,
      note: true,
    };
  }

  const calling = tick >= 7 && tick <= 12;
  return {
    visible: tick >= 1 && tick <= 12,
    shiftX: BUZZ_PX[Math.min(tick, BUZZ_PX.length - 1)] ?? 0,
    ringing: tick === 5 || tick === 6,
    calling,
    note: calling,
  };
}
