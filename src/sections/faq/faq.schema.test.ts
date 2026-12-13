import { expect, it } from "vitest";
import { faqContent } from "./faq.content";
import { faqPageSchema } from "./faq.schema";

it("mirrors the rendered FAQ", () => {
  const entities = faqPageSchema().mainEntity as unknown as readonly {
    name: string;
    acceptedAnswer: { text: string };
  }[];
  expect(entities).toHaveLength(7);
  entities.forEach((entity, i) => {
    expect(entity.name).toBe(faqContent.items[i]?.question);
    expect(entity.acceptedAnswer.text).toBe(faqContent.items[i]?.answer);
  });
});

it("keeps answers short", () => {
  for (const { answer } of faqContent.items) {
    expect(answer.split(/(?<=[.!?])\s/).length).toBeLessThanOrEqual(2);
  }
});

it("keeps the ban-risk caveat", () => {
  expect(faqContent.items[0]?.answer).toMatch(/no provider can promise/i);
});
