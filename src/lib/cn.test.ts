import { describe, expect, it } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("lets custom tracking tokens replace built-in tracking", () => {
    expect(cn("tracking-normal", "tracking-display")).toBe("tracking-display");
    expect(cn("tracking-display", "tracking-label")).toBe("tracking-label");
    expect(cn("tracking-eyebrow", "tracking-eyebrow-wide")).toBe(
      "tracking-eyebrow-wide",
    );
    expect(cn("tracking-caps-wide", "tracking-caps")).toBe("tracking-caps");
  });

  it("lets custom radius tokens replace each other", () => {
    expect(cn("rounded-pill", "rounded-card")).toBe("rounded-card");
    expect(cn("rounded-card", "rounded-tile")).toBe("rounded-tile");
  });

  it("lets custom shadow tokens replace each other", () => {
    expect(cn("shadow-stage", "shadow-story-card")).toBe("shadow-story-card");
    expect(cn("shadow-md", "shadow-chat-panel")).toBe("shadow-chat-panel");
  });

  it("keeps a custom font size and a text colour together", () => {
    expect(cn("text-h2", "text-white")).toBe("text-h2 text-white");
    expect(cn("text-hero", "text-h2")).toBe("text-h2");
    expect(cn("text-beat tracking-beat", "text-white")).toBe(
      "text-beat tracking-beat text-white",
    );
  });
});
