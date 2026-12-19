import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Small uppercase pill for status labels (the legal pages' document tag). */
export function Badge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-pill bg-mist px-3 py-1 text-[0.65rem] font-semibold tracking-label text-forest uppercase",
        className,
      )}
      {...props}
    />
  );
}
