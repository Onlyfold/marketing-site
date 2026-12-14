/*
 * The industries auto-tour as pure functions. Every 750ms the tick `k` steps: the question lands
 * at 1 (with the reply typing), the answer at 2, the outcome at 3; after 7 the tour moves to the
 * next industry at 0. Picking a card holds it: its chat plays out once and the tour stops.
 */

export const TOUR_TICK_MS = 750;

/** Ticks each industry stays selected before the tour moves on. */
export const TICKS_PER_INDUSTRY = 7;

/** The tick at which the whole chat shows: the rest state for first render and reduced motion. */
export const FULL_CHAT_TICK = 3;

export interface TourState {
  /** Index of the selected industry. */
  readonly picked: number;
  readonly k: number;
  /** The visitor picked a card: no more auto-advance. */
  readonly held: boolean;
}

/** First render (server and client): the first industry with its whole chat. */
export const INITIAL_TOUR: TourState = {
  picked: 0,
  k: FULL_CHAT_TICK,
  held: false,
};

/** One 750ms step of the tour over `count` industries. */
export function tourTick(state: TourState, count: number): TourState {
  const k = state.k + 1;
  if (k > TICKS_PER_INDUSTRY && !state.held) {
    return { ...state, picked: (state.picked + 1) % count, k: 0 };
  }
  return { ...state, k: Math.min(k, TICKS_PER_INDUSTRY + 1) };
}

/** The visitor picks `index`: held; its chat replays from empty when motion is allowed. */
export function tourPick(index: number, animated: boolean): TourState {
  return { picked: index, k: animated ? 0 : FULL_CHAT_TICK, held: true };
}

/**
 * The tour's first run (section in view, motion allowed): play the selected industry from an
 * empty chat, unless the visitor already picked one.
 */
export function tourStart(state: TourState): TourState {
  return state.held ? state : { ...state, k: 0 };
}

/**
 * Whether the 750ms timer should run: only with motion allowed; while touring, only in view, and
 * while paused (focus or pointer on the cards) only until the current chat is whole, so a pause
 * never freezes a half-played chat; once held, only until the picked chat has played.
 */
export function tourRunning(
  state: TourState,
  {
    animated,
    inView,
    paused,
  }: {
    readonly animated: boolean;
    readonly inView: boolean;
    readonly paused: boolean;
  },
): boolean {
  if (!animated) return false;
  const chatPlaying = state.k < FULL_CHAT_TICK;
  if (state.held) return chatPlaying;
  return inView && (!paused || chatPlaying);
}

export interface ChatStage {
  readonly question: boolean;
  /** The reply's typing dots. */
  readonly typing: boolean;
  readonly answer: boolean;
  readonly outcome: boolean;
}

/** What the chat shows at tick `k`. */
export function chatStage(k: number): ChatStage {
  return {
    question: k >= 1,
    typing: k === 1,
    answer: k >= 2,
    outcome: k >= 3,
  };
}

/** Width of the selected card's progress bar, in percent. */
export function tourProgress(k: number): number {
  return Math.min(100, Math.round((k / TICKS_PER_INDUSTRY) * 100));
}
