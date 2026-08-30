"use client";

import { RefreshCw, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlatformChip } from "@/components/brand/platform";
import { PLATFORM_LABEL, CATEGORY_LABEL } from "@/lib/mock";
import { formatBRL, formatNumberCompact } from "@/lib/format";
import type { Service } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  onBuy,
}: {
  service: Service;
  onBuy: (s: Service) => void;
}) {
  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-2xl border bg-surface p-5 shadow-card transition-shadow hover:shadow-pop",
        service.featured ? "border-cobalt-600/40" : "border-line"
      )}
    >
      {service.featured && (
        <span className="absolute -top-2.5 right-5 rounded-full bg-coral-500 px-2.5 py-0.5 text-[11px] font-semibold text-white">
          Mais vendido
        </span>
      )}
      <div className="flex items-start gap-3">
        <PlatformChip platform={service.platform} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-[15px] font-semibold text-ink-900">
              {service.name}
            </h3>
          </div>
          <p className="text-xs text-ink-400">
            {PLATFORM_LABEL[service.platform]} ·{" "}
            {CATEGORY_LABEL[service.category]}
          </p>
        </div>
        {service.quality === "premium" && (
          <span className="rounded-md bg-cobalt-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-cobalt-700">
            Premium
          </span>
        )}
      </div>

      <p className="mt-3 line-clamp-2 min-h-[40px] text-sm leading-relaxed text-ink-600">
        {service.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink-400">
        <span className="inline-flex items-center gap-1">
          <Zap className="h-3.5 w-3.5 text-cobalt-600" /> {service.speed}
        </span>
        {service.refill && (
          <span className="inline-flex items-center gap-1">
            <RefreshCw className="h-3.5 w-3.5 text-emerald-600" /> Reposição
          </span>
        )}
        <span>
          {formatNumberCompact(service.min)}–{formatNumberCompact(service.max)}
        </span>
      </div>

      <div className="mt-5 flex items-end justify-between border-t border-line pt-4">
        <div>
          <p className="text-[11px] text-ink-400">a partir de</p>
          <p className="font-display text-xl font-bold text-ink-900">
            {formatBRL(service.price)}
            <span className="text-sm font-medium text-ink-400"> /1k</span>
          </p>
        </div>
        <Button size="sm" onClick={() => onBuy(service)}>
          Comprar
        </Button>
      </div>
    </article>
  );
}
