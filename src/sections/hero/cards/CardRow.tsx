import type { ReactNode } from "react";
import { Chip, type ChipVariant } from "@/components/ui/Chip";

interface CardRowProps {
  /** Leading mark: a source icon or a step number. */
  readonly leading: ReactNode;
  readonly title: string;
  readonly detail: string;
  readonly status: { readonly variant: ChipVariant; readonly label: string };
}

/** Sunken row inside a hero card: mark, two lines of text, status chip. */
export function CardRow({ leading, title, detail, status }: CardRowProps) {
  return (
    <div className="flex items-center gap-3 rounded-chip bg-forest-sunken px-3 py-2.5">
      {leading}
      <div className="min-w-0 flex-1">
        <div className="text-sm/[18px] font-medium text-white">{title}</div>
        <div className="text-xs/4 text-white/62">{detail}</div>
      </div>
      <Chip variant={status.variant}>{status.label}</Chip>
    </div>
  );
}
