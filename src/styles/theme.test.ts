import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("./theme.css", import.meta.url), "utf8");
const token = (name: string) =>
  css
    .match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1]
    ?.trim()
    .toLowerCase();

describe("brand tokens", () => {
  it.each([
    ["color-ink", "#151e1c"],
    ["color-forest", "#22332e"],
    ["color-forest-panel", "#243530"],
    ["color-sage", "#8fd3b4"],
    ["color-green", "#2e8b6a"],
    ["color-green-deep", "#2e6b57"],
    ["color-mist", "#f1f3f2"],
    ["color-paper", "#f5f5f5"],
    ["color-line", "#e5e5e5"],
    ["color-mint", "#dcfce7"],
    ["color-glass", "rgb(41 58 50 / 0.8)"],
    ["color-story-1", "#162622"],
    ["color-story-2", "#1f3630"],
    ["color-story-3", "#2c4a42"],
    ["color-story-4", "#dce6e0"],
  ])("%s is %s", (name, value) => expect(token(name)).toBe(value));

  it.each([
    ["tracking-eyebrow", "1.04px"],
    ["tracking-eyebrow-wide", "1.4px"],
    ["tracking-caps", "1px"],
    ["tracking-caps-wide", "1.2px"],
  ])("label tracking %s is %s (v2 boards)", (name, value) =>
    expect(token(name)).toBe(value),
  );

  it("frosts the mobile header pill over day grounds (MobileNav board)", () => {
    expect(token("shadow-header-pill-day")?.replace(/\s+/g, " ")).toBe(
      "0 8px 24px rgb(21 30 28 / 0.1), inset 0 0 0 1px rgb(34 51 46 / 0.08)",
    );
  });

  it("uses DM Sans", () => {
    expect(css).toMatch(/--font-sans:\s*var\(--font-dm-sans\)/);
  });
});
