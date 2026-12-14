import { buildLlmsTxt } from "@/lib/seo/llms-txt";
import { faqContent } from "@/sections/faq";
import { industriesContent } from "@/sections/industries";

export const dynamic = "force-static";

export function GET(): Response {
  const body = buildLlmsTxt({
    industries: industriesContent.industries,
    faq: faqContent.items,
  });
  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
