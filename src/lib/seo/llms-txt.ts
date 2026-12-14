import { siteConfig } from "@/config/site";

export interface LlmsTxtInput {
  readonly industries: readonly {
    readonly name: string;
    readonly moment: string;
  }[];
  readonly faq: readonly {
    readonly question: string;
    readonly answer: string;
  }[];
}

/**
 * /llms.txt (llmstxt.org): a plain Markdown brief for AI assistants and answer engines,
 * built from the same config and content the page renders so it cannot drift from it.
 */
export function buildLlmsTxt({ industries, faq }: LlmsTxtInput): string {
  const { name, url, description, contact, about, links } = siteConfig;
  const demoUrl = links.demo.replace(/'/g, "%27");

  return [
    `# ${name}`,
    "",
    `> ${description}`,
    "",
    about.summary,
    "",
    "## Key facts",
    "",
    `- Website: ${url}`,
    `- For: ${about.audience}`,
    `- Languages: ${about.languages.join(", ")}`,
    `- Setup: ${about.setup}`,
    `- Book a demo on WhatsApp: ${contact.phone} (${demoUrl})`,
    `- Email: ${contact.email}`,
    "",
    "## Industries",
    "",
    ...industries.map((industry) => `- ${industry.name}: ${industry.moment}`),
    "",
    "## Questions buyers ask",
    "",
    ...faq.flatMap((item) => [`### ${item.question}`, "", item.answer, ""]),
    "## Pages",
    "",
    `- [Home](${url}/): what ${name} does, how one lead goes from first message to booked, industries, Meta ads, FAQ`,
    `- [Privacy policy](${url}${links.privacy})`,
    `- [Terms of service](${url}${links.terms})`,
    `- [Data deletion](${url}${links.dataDeletion})`,
    "",
  ].join("\n");
}
