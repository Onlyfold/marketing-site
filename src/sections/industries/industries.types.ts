/** One industry: its card, and the WhatsApp chat the panel shows while it is selected. */
export interface Industry {
  readonly name: string;
  /** One line under the name on the card. */
  readonly moment: string;
  /** 24×24 stroked path for the card icon. */
  readonly icon: string;
  /** Business shown in the chat header, with its avatar initials. */
  readonly business: string;
  readonly initials: string;
  readonly question: string;
  readonly answer: string;
  /** Chip under the chat. */
  readonly outcome: string;
  readonly askedAt: string;
  readonly answeredAt: string;
}

/** Fixed text of the chat panel. */
export interface ChatLabels {
  /** Status line under the business name. */
  readonly status: string;
  /** Read receipt after the reply's time. */
  readonly read: string;
  /** Speaker labels for the screen-reader transcript of the chat. */
  readonly transcript: {
    readonly asked: string;
    readonly replied: string;
    readonly outcome: string;
  };
}
