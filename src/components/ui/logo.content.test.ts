import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { logoContent } from "./logo.content";

describe("logo content", () => {
  it.each(["night", "day"] as const)(
    "declares the %s wordmark's real size, so the header never shifts",
    (tone) => {
      const { src, width, height } = logoContent[tone];
      const svg = readFileSync(
        new URL(`../../../public${src}`, import.meta.url),
        "utf8",
      );
      expect(svg).toContain(`viewBox="0 0 ${width} ${height}"`);
    },
  );
});
