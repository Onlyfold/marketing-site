import type { ChatLabels, Industry } from "./industries.types";

/** The whole chat as one sentence for screen readers (the drawn chat is decorative). */
export function chatTranscript(industry: Industry, labels: ChatLabels): string {
  const { asked, replied, outcome } = labels.transcript;
  return `${industry.business}. ${asked}: ${industry.question} ${replied}: ${industry.answer} ${outcome}: ${industry.outcome}.`;
}
