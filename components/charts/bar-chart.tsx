"use client";

import * as React from "react";
import type { Point } from "@/lib/mock/metrics";

export function BarChart({
  data,
  height = 220,
  formatValue = (v: number) => String(v),
}: {
  data: Point[];
  height?: number;
  formatValue?: (v: number) => string;
}) {
  const max = Math.max(...data.map((d) => d.value)) * 1.1;
  const [hover, setHover] = React.useState<number | null>(null);

  return (
    <div className="w-full">
      <div className="flex items-end gap-2" style={{ height }}>
        {data.map((d, i) => {
          const pct = (d.value / max) * 100;
          const active = hover === i;
          return (
            <div
              key={i}
              className="group flex flex-1 flex-col items-center justify-end"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            >
              <div
                className="relative flex w-full justify-center"
                style={{ height: `${pct}%` }}
              >
                <div
                  className={
                    "w-full max-w-[46px] rounded-t-md transition-colors " +
                    (active ? "bg-cobalt-600" : "bg-cobalt-500/85")
                  }
                />
                {active && (
                  <div className="absolute -top-8 whitespace-nowrap rounded-lg bg-navy-950 px-2 py-1 text-[11px] font-medium text-white shadow-pop">
                    {formatValue(d.value)}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex gap-2">
        {data.map((d, i) => (
          <span
            key={i}
            className="flex-1 text-center text-[11px] text-ink-400"
          >
            {d.label}
          </span>
        ))}
      </div>
    </div>
  );
}
