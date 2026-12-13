import { describe, expect, it } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("lets custom tracking tokens replace built-in tracking", () => {
    expect(cn("tracking-normal", "tracking-display")).toBe("tracking-display");
    expect(cn("tracking-display", "tracking-label")).toBe("tracking-label");
  });

  it("lets custom radius tokens replace each other", () => {
    expect(cn("rounded-pill", "rounded-card")).toBe("rounded-card");
    expect(cn("rounded-card", "rounded-chip")).toBe("rounded-chip");
  });

  it("lets custom shadow tokens replace each other", () => {
    expect(cn("shadow-soft", "shadow-float")).toBe("shadow-float");
    expect(cn("shadow-md", "shadow-dark")).toBe("shadow-dark");
  });

  it("keeps a custom font size and a text colour together", () => {
    expect(cn("text-h2", "text-white")).toBe("text-h2 text-white");
    expect(cn("text-beat tracking-beat", "text-white")).toBe(
      "text-beat tracking-beat text-white",
    );
  });
});
