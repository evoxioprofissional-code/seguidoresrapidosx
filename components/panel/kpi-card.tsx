import * as React from "react";
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { Sparkline } from "@/components/charts/sparkline";
import { cn } from "@/lib/utils";

export function KpiCard({
  label,
  value,
  delta,
  deltaSuffix = "vs. mês anterior",
  icon: Icon,
  spark,
  sparkColor = "var(--cobalt-600)",
  accent = "cobalt",
}: {
  label: string;
  value: string;
  delta?: number;
  deltaSuffix?: string;
  icon: LucideIcon;
  spark?: number[];
  sparkColor?: string;
  accent?: "cobalt" | "emerald" | "coral" | "navy";
}) {
  const up = (delta ?? 0) >= 0;
  const accents: Record<string, string> = {
    cobalt: "bg-cobalt-50 text-cobalt-600",
    emerald: "bg-emerald-50 text-emerald-600",
    coral: "bg-coral-50 text-coral-600",
    navy: "bg-navy-950 text-white",
  };

  return (
    <div className="rounded-md border border-line bg-surface p-5 shadow-card">
      <div className="flex items-center justify-between">
        <span
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl",
            accents[accent]
          )}
        >
          <Icon className="h-5 w-5" />
        </span>
        {delta !== undefined && (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold",
              up ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600"
            )}
          >
            {up ? (
              <ArrowUpRight className="h-3.5 w-3.5" />
            ) : (
              <ArrowDownRight className="h-3.5 w-3.5" />
            )}
            {Math.abs(delta).toLocaleString("pt-BR", {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
            })}
            %
          </span>
        )}
      </div>

      <p className="mt-4 text-sm text-ink-400">{label}</p>
      <div className="mt-1 flex items-end justify-between gap-3">
        <p className="font-display text-[28px] font-bold leading-none tabular text-ink-900">
          {value}
        </p>
        {spark && <Sparkline data={spark} color={sparkColor} />}
      </div>
      {delta !== undefined && (
        <p className="mt-2 text-xs text-ink-400">{deltaSuffix}</p>
      )}
    </div>
  );
}
