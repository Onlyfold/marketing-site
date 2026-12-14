import { describe, expect, it } from "vitest";
import { trustedByContent } from "./trusted-by.content";

describe("trusted-by content", () => {
  it("lists five uniquely named client wordmarks", () => {
    const names = trustedByContent.clients.map((client) => client.name);
    expect(names).toHaveLength(5);
    expect(new Set(names).size).toBe(5);
  });
});
