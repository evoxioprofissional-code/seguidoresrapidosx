import { cn } from "@/lib/utils";

export function SectionHeading({
  kicker,
  kickerColor = "text-tangerine-500",
  title,
  description,
  align = "left",
  className,
}: {
  kicker?: string;
  kickerColor?: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      {kicker && (
        <p
          className={cn(
            "mb-4 text-[13px] font-extrabold uppercase tracking-[0.14em]",
            kickerColor
          )}
        >
          {kicker}
        </p>
      )}
      <h2 className="text-balance font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-extrabold leading-[1.05] tracking-tight text-ink-900">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[17px] leading-relaxed text-ink-600">
          {description}
        </p>
      )}
    </div>
  );
}
