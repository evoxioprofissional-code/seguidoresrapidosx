"use client";

import * as React from "react";
import type { Point } from "@/lib/mock/metrics";

/** Área + linha suave, responsiva (viewBox). Sem dependência de biblioteca. */
export function AreaChart({
  data,
  height = 220,
  color = "var(--cobalt-600)",
  fill = "var(--cobalt-600)",
  formatValue = (v: number) => String(v),
}: {
  data: Point[];
  height?: number;
  color?: string;
  fill?: string;
  formatValue?: (v: number) => string;
}) {
  const w = 640;
  const h = height;
  const padX = 8;
  const padY = 18;
  const [hover, setHover] = React.useState<number | null>(null);

  const values = data.map((d) => d.value);
  const max = Math.max(...values) * 1.15;
  const min = Math.min(...values, 0);
  const range = max - min || 1;

  const stepX = (w - padX * 2) / (data.length - 1);
  const pts = data.map((d, i) => {
    const x = padX + i * stepX;
    const y = padY + (1 - (d.value - min) / range) * (h - padY * 2);
    return { x, y };
  });

  // caminho suavizado (Catmull-Rom -> Bézier)
  const line = smoothPath(pts);
  const area = `${line} L ${pts[pts.length - 1].x},${h - padY} L ${pts[0].x},${h - padY} Z`;
  const gid = React.useId().replace(/:/g, "");

  return (
    <div className="relative w-full">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full"
        preserveAspectRatio="none"
        style={{ height }}
        onMouseLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id={`ac-${gid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={fill} stopOpacity="0.16" />
            <stop offset="100%" stopColor={fill} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* linhas-guia horizontais */}
        {[0.25, 0.5, 0.75].map((t) => (
          <line
            key={t}
            x1={padX}
            x2={w - padX}
            y1={padY + t * (h - padY * 2)}
            y2={padY + t * (h - padY * 2)}
            stroke="var(--line)"
            strokeDasharray="3 4"
          />
        ))}

        <path d={area} fill={`url(#ac-${gid})`} />
        <path
          d={line}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />

        {hover !== null && (
          <line
            x1={pts[hover].x}
            x2={pts[hover].x}
            y1={padY}
            y2={h - padY}
            stroke="var(--cobalt-600)"
            strokeOpacity="0.3"
            vectorEffect="non-scaling-stroke"
          />
        )}
        {pts.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={hover === i ? 5 : 0}
            fill="white"
            stroke={color}
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
        ))}

        {/* zonas de hover */}
        {data.map((_, i) => (
          <rect
            key={i}
            x={padX + i * stepX - stepX / 2}
            y={0}
            width={stepX}
            height={h}
            fill="transparent"
            onMouseEnter={() => setHover(i)}
          />
        ))}
      </svg>

      {/* rótulos eixo X */}
      <div className="mt-2 flex justify-between px-1 text-[11px] text-ink-400">
        {data.map((d, i) => (
          <span
            key={i}
            className={
              i % Math.ceil(data.length / 7) === 0 ? "block" : "hidden sm:block"
            }
          >
            {d.label}
          </span>
        ))}
      </div>

      {hover !== null && (
        <div
          className="pointer-events-none absolute -translate-x-1/2 rounded-lg bg-navy-950 px-2.5 py-1.5 text-xs font-medium text-white shadow-pop"
          style={{
            left: `${(pts[hover].x / w) * 100}%`,
            top: `${(pts[hover].y / h) * 100 - 14}%`,
          }}
        >
          {formatValue(data[hover].value)}
        </div>
      )}
    </div>
  );
}

function smoothPath(pts: { x: number; y: number }[]) {
  if (pts.length < 2) return "";
  let d = `M ${pts[0].x},${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.y}`;
  }
  return d;
}
