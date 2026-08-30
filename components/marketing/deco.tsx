import * as React from "react";
import { cn } from "@/lib/utils";

/** Palavra com grifo de marca-texto atrás (levemente torto, feito à mão). */
export function Highlight({
  children,
  color = "bg-sun-400",
  className,
}: {
  children: React.ReactNode;
  color?: string;
  className?: string;
}) {
  return (
    <span className={cn("relative isolate inline-block", className)}>
      <span
        aria-hidden
        className={cn(
          "absolute -inset-x-1.5 bottom-[0.06em] top-[48%] -z-10 -rotate-1 rounded-[4px]",
          color
        )}
      />
      {children}
    </span>
  );
}

/** Sublinhado ondulado desenhado à mão. */
export function Squiggle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 12"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden
    >
      <path
        d="M3 8.5c22-7 44-7 66 0s44 7 66 0 44-7 82 0"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Estrelinha/brilho — marca gráfica da marca. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 0c.9 6.5 4.6 10.2 12 11-7.4.8-11.1 4.5-12 12-.9-7.5-4.6-11.2-12-12 7.4-.8 11.1-4.5 12-11z" />
    </svg>
  );
}

/** Seta curva desenhada à mão. */
export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 64" fill="none" className={className} aria-hidden>
      <path
        d="M4 10c30-6 62 2 70 34"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M60 39c6 2 10 3 15 5-3 4-6 8-8 14"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Selo/adesivo levemente torto com sombra dura. */
export function Sticker({
  children,
  className,
  rotate = "-rotate-3",
}: {
  children: React.ReactNode;
  className?: string;
  rotate?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border-2 border-ink-900 bg-surface px-3 py-1 text-[13px] font-bold text-ink-900 shadow-lift",
        rotate,
        className
      )}
    >
      {children}
    </span>
  );
}
