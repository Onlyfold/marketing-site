import { describe, expect, it } from "vitest";
import {
  chatStage,
  FULL_CHAT_TICK,
  INITIAL_TOUR,
  tourPick,
  tourProgress,
  tourRunning,
  tourStart,
  tourTick,
  type TourState,
} from "./industry-tour";

const run = (state: TourState, ticks: number, count = 8) =>
  Array.from({ length: ticks }).reduce<TourState>(
    (current) => tourTick(current, count),
    state,
  );

describe("industries tour", () => {
  it("starts on the first industry with its whole chat", () => {
    expect(INITIAL_TOUR).toEqual({ picked: 0, k: FULL_CHAT_TICK, held: false });
    expect(chatStage(INITIAL_TOUR.k)).toEqual({
      question: true,
      typing: false,
      answer: true,
      outcome: true,
    });
  });

  it("plays question with typing, then answer, then outcome", () => {
    expect(chatStage(0)).toEqual({
      question: false,
      typing: false,
      answer: false,
      outcome: false,
    });
    expect(chatStage(1)).toEqual({
      question: true,
      typing: true,
      answer: false,
      outcome: false,
    });
    expect(chatStage(2)).toMatchObject({
      typing: false,
      answer: true,
      outcome: false,
    });
    expect(chatStage(7)).toMatchObject({
      question: true,
      answer: true,
      outcome: true,
    });
  });

  it("moves to the next industry after tick 7, from an empty chat", () => {
    const start: TourState = { picked: 2, k: 0, held: false };
    expect(run(start, 7)).toEqual({ picked: 2, k: 7, held: false });
    expect(run(start, 8)).toEqual({ picked: 3, k: 0, held: false });
  });

  it("wraps from the last industry to the first", () => {
    expect(tourTick({ picked: 7, k: 7, held: false }, 8)).toEqual({
      picked: 0,
      k: 0,
      held: false,
    });
  });

  it("never advances once the visitor picks a card", () => {
    const picked = tourPick(5, true);
    expect(picked).toEqual({ picked: 5, k: 0, held: true });
    expect(run(picked, 40)).toEqual({ picked: 5, k: 8, held: true });
  });

  it("shows the whole chat at once when a card is picked without motion", () => {
    expect(tourPick(4, false)).toEqual({
      picked: 4,
      k: FULL_CHAT_TICK,
      held: true,
    });
  });

  it("plays its first run from an empty chat, unless a card was picked", () => {
    expect(tourStart(INITIAL_TOUR)).toEqual({ picked: 0, k: 0, held: false });
    const held = tourPick(3, true);
    expect(tourStart(held)).toBe(held);
  });

  it("tours only with motion, in view and unpaused", () => {
    const touring: TourState = { picked: 0, k: 4, held: false };
    const on = { animated: true, inView: true, paused: false };
    expect(tourRunning(touring, on)).toBe(true);
    expect(tourRunning(touring, { ...on, inView: false })).toBe(false);
    expect(tourRunning(touring, { ...on, animated: false })).toBe(false);
    expect(tourRunning(touring, { ...on, paused: true })).toBe(false);
  });

  it("finishes a half-played chat before a pause takes hold", () => {
    const on = { animated: true, inView: true, paused: true };
    expect(tourRunning({ picked: 2, k: 1, held: false }, on)).toBe(true);
    expect(tourRunning({ picked: 2, k: FULL_CHAT_TICK, held: false }, on)).toBe(
      false,
    );
  });

  it("plays a picked chat out even while focused, then stops", () => {
    const held = tourPick(1, true);
    const focused = { animated: true, inView: true, paused: true };
    expect(tourRunning(held, focused)).toBe(true);
    expect(tourRunning(held, { ...focused, inView: false })).toBe(true);
    expect(tourRunning(run(held, FULL_CHAT_TICK), focused)).toBe(false);
  });

  it("fills the progress bar over seven ticks", () => {
    expect(tourProgress(0)).toBe(0);
    expect(tourProgress(FULL_CHAT_TICK)).toBe(43);
    expect(tourProgress(7)).toBe(100);
    expect(tourProgress(8)).toBe(100);
  });
});
