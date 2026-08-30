"use client";

import * as React from "react";
import type { Point } from "@/lib/mock/metrics";

const COLORS = [
  "var(--cobalt-600)",
  "var(--emerald-500)",
  "var(--coral-500)",
  "var(--amber-600)",
  "var(--ink-400)",
];

export function DonutChart({
  data,
  size = 180,
  centerLabel,
  centerValue,
}: {
  data: Point[];
  size?: number;
  centerLabel?: string;
  centerValue?: string;
}) {
  const total = data.reduce((a, b) => a + b.value, 0);
  const r = 60;
  const c = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:gap-7">
      <svg viewBox="0 0 160 160" style={{ width: size, height: size }}>
        <g transform="rotate(-90 80 80)">
          {data.map((d, i) => {
            const frac = d.value / total;
            const dash = frac * c;
            const seg = (
              <circle
                key={i}
                cx="80"
                cy="80"
                r={r}
                fill="none"
                stroke={COLORS[i % COLORS.length]}
                strokeWidth="20"
                strokeDasharray={`${dash} ${c - dash}`}
                strokeDashoffset={-offset}
                strokeLinecap="butt"
              />
            );
            offset += dash;
            return seg;
          })}
        </g>
        {(centerValue || centerLabel) && (
          <text textAnchor="middle">
            <tspan
              x="80"
              y="76"
              className="fill-ink-900 font-display text-[22px] font-bold"
            >
              {centerValue}
            </tspan>
            <tspan x="80" y="94" className="fill-ink-400 text-[11px]">
              {centerLabel}
            </tspan>
          </text>
        )}
      </svg>

      <ul className="w-full space-y-2.5 sm:w-auto">
        {data.map((d, i) => (
          <li key={i} className="flex items-center gap-2.5 text-sm">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: COLORS[i % COLORS.length] }}
            />
            <span className="text-ink-600">{d.label}</span>
            <span className="ml-auto pl-6 font-medium tabular text-ink-900">
              {Math.round((d.value / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
