import { describe, expect, it } from "vitest";
import { captureContent, chatContent } from "./story.content";
import {
  ALERT_LOOP,
  CHAT_LOOP,
  alertFrame,
  captureFieldAnswered,
  captureFieldDelay,
  captureSyncDelay,
  chatFrame,
} from "./story-loops";

const { messages } = chatContent;

describe("chatFrame", () => {
  it("finishes with every message and both chips", () => {
    expect(chatFrame(null, messages)).toEqual({
      shown: 5,
      typing: null,
      chips: true,
    });
  });

  it("opens on Rohan's first message, then types before each message lands", () => {
    expect(chatFrame(0, messages)).toEqual({
      shown: 1,
      typing: null,
      chips: false,
    });
    expect(chatFrame(1, messages)).toEqual({
      shown: 1,
      typing: "out",
      chips: false,
    });
    expect(chatFrame(2, messages)).toEqual({
      shown: 2,
      typing: "in",
      chips: false,
    });
    expect(chatFrame(5, messages)).toEqual({
      shown: 5,
      typing: null,
      chips: false,
    });
  });

  it("holds the chips for the last five ticks of the cycle", () => {
    const withChips = Array.from({ length: CHAT_LOOP.ticks }, (_, tick) =>
      chatFrame(tick, messages),
    ).filter((frame) => frame.chips);
    expect(withChips).toHaveLength(5);
    expect(CHAT_LOOP.intervalMs * withChips.length).toBeGreaterThanOrEqual(
      3000,
    );
  });
});

describe("alertFrame", () => {
  it("finishes visible on Call now, with the note", () => {
    expect(alertFrame(null)).toEqual({
      visible: true,
      shiftX: 0,
      ringing: false,
      calling: false,
      note: true,
    });
  });

  it("drops in, buzzes, rings, calls and clears within one cycle", () => {
    const frames = Array.from({ length: ALERT_LOOP.ticks }, (_, tick) =>
      alertFrame(tick),
    );
    expect(frames.map((f) => f.visible)).toEqual([
      false,
      ...Array<boolean>(12).fill(true),
      false,
    ]);
    expect(frames.slice(0, 6).map((f) => f.shiftX)).toEqual([
      0, 0, -4, 4, -2, 0,
    ]);
    expect(frames.findIndex((f) => f.ringing)).toBe(5);
    expect(frames.findIndex((f) => f.calling)).toBe(7);
    expect(frames.every((f) => !(f.ringing && f.calling))).toBe(true);
    expect(frames[13]?.calling).toBe(false);
  });
});

describe("beat 1 fill", () => {
  it("fills the fields in order, then syncs to the CRM", () => {
    const fields = captureContent.lead.fields.length;
    expect(fields).toBe(4);
    expect(captureFieldDelay(0)).toBeCloseTo(0.6);
    for (let i = 1; i < fields; i++) {
      expect(captureFieldAnswered(i)).toBeGreaterThan(
        captureFieldAnswered(i - 1),
      );
    }
    expect(captureSyncDelay(fields)).toBeGreaterThan(captureFieldAnswered(3));
    expect(captureSyncDelay(fields)).toBeCloseTo(3.52);
  });
});
