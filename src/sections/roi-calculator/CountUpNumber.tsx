"use client";

import { useState } from "react";
import { useCountUp } from "@/lib/animations/use-count-up";
import { formatInrCompact, formatLeadsCount } from "@/lib/format-number";
import type { CountUnit } from "./roi-calculator.types";

const FORMATTERS: Record<CountUnit, (value: number) => string> = {
  leads: formatLeadsCount,
  inr: formatInrCompact,
};

interface CountUpNumberProps {
  readonly value: number;
  readonly unit: CountUnit;
}

/** A figure that counts up when it scrolls into view and re-tweens as its value changes. */
export function CountUpNumber({ value, unit }: CountUpNumberProps) {
  const format = FORMATTERS[unit];
  // Fixed first paint (the server string): the hook owns the text node afterwards.
  const [initial] = useState(() => format(value));
  const ref = useCountUp<HTMLSpanElement>(value, { format, duration: 1.2 });

  return (
    <span ref={ref} suppressHydrationWarning>
      {initial}
    </span>
  );
}
