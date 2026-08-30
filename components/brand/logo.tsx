import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-[10px] bg-cobalt-600 text-white",
        className
      )}
      aria-hidden
    >
      <svg viewBox="0 0 24 24" fill="none" className="h-[62%] w-[62%]">
        <path
          d="M4 15.5 9 10l3.2 3.2L20 5.5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 5.5h5v5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="4" cy="19" r="1.4" fill="currentColor" />
        <circle cx="9.5" cy="19" r="1.4" fill="currentColor" opacity="0.6" />
        <circle cx="15" cy="19" r="1.4" fill="currentColor" opacity="0.35" />
      </svg>
    </span>
  );
}

export function Logo({
  variant = "full",
  className,
}: {
  variant?: "full" | "compact";
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="h-8 w-8" />
      {variant === "full" && (
        <span className="font-display text-[17px] font-bold leading-none tracking-tight text-ink-900">
          Seguidores<span className="text-cobalt-600">Rapidos</span>
          <span className="text-tangerine-500">X</span>
        </span>
      )}
    </span>
  );
}
