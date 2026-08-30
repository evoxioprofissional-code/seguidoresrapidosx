import * as React from "react";
import { cn } from "@/lib/utils";

type Tone =
  | "neutral"
  | "cobalt"
  | "emerald"
  | "amber"
  | "coral"
  | "rose"
  | "navy";

const tones: Record<Tone, string> = {
  neutral: "bg-ink-900/[0.06] text-ink-600",
  cobalt: "bg-cobalt-50 text-cobalt-700",
  emerald: "bg-emerald-50 text-emerald-700",
  amber: "bg-amber-50 text-amber-700",
  coral: "bg-coral-50 text-coral-600",
  rose: "bg-rose-50 text-rose-600",
  navy: "bg-navy-950 text-white",
};

export function Badge({
  tone = "neutral",
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        tones[tone],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
