"use client";

import * as React from "react";
import { Select } from "@/components/ui/select";
import { useDemo } from "@/lib/store";
import { computeMargin, computeProfit, marginTone } from "@/lib/pricing";
import { formatBRL } from "@/lib/format";
import type { PricingMode, Service } from "@/lib/types";
import { cn } from "@/lib/utils";

const modeOptions = [
  { value: "fixed", label: "Preço fixo" },
  { value: "markup", label: "Markup %" },
  { value: "multiplier", label: "Multiplicador" },
];

/** Select do modo de precificação (mantém o preço contínuo ao trocar). */
export function ModeSelect({ service }: { service: Service }) {
  const update = useDemo((s) => s.updateServicePricing);

  const onChange = (m: string) => {
    const mode = m as PricingMode;
    if (mode === "markup") {
      const implied = Math.round(((service.price / service.cost - 1) * 100) * 10) / 10;
      update(service.id, { pricingMode: "markup", pricingValue: implied });
    } else if (mode === "multiplier") {
      const mult = Math.round((service.price / service.cost) * 100) / 100;
      update(service.id, { pricingMode: "multiplier", pricingValue: mult });
    } else {
      update(service.id, { pricingMode: "fixed", price: service.price });
    }
  };

  return (
    <Select
      options={modeOptions}
      value={service.pricingMode}
      onValueChange={onChange}
      ariaLabel="Modo de precificação"
      className="h-9 min-w-[132px]"
    />
  );
}

/** Input do parâmetro conforme o modo. */
export function ParamInput({ service }: { service: Service }) {
  const update = useDemo((s) => s.updateServicePricing);
  const isFixed = service.pricingMode === "fixed";
  const isMarkup = service.pricingMode === "markup";

  const value = isFixed ? service.price : service.pricingValue;
  const adorn = isFixed ? "R$" : isMarkup ? "%" : "×";

  const onChange = (raw: string) => {
    const num = Number(raw.replace(",", "."));
    if (Number.isNaN(num)) return;
    if (isFixed) update(service.id, { pricingMode: "fixed", price: num });
    else update(service.id, { pricingMode: service.pricingMode, pricingValue: num });
  };

  return (
    <div className="relative w-[104px]">
      <span
        className={cn(
          "pointer-events-none absolute top-1/2 -translate-y-1/2 text-xs font-medium text-ink-400",
          isFixed ? "left-2.5" : "right-2.5"
        )}
      >
        {adorn}
      </span>
      <input
        type="number"
        step={isMarkup ? "1" : "0.01"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "h-9 w-full rounded-[10px] border border-line bg-surface text-sm tabular text-ink-900 transition-colors hover:border-ink-400/40 focus:border-cobalt-600 focus-visible:outline-none",
          isFixed ? "pl-8 pr-2" : "pl-3 pr-7"
        )}
        aria-label="Parâmetro de preço"
      />
    </div>
  );
}

export function MarginPill({ cost, price }: { cost: number; price: number }) {
  const margin = computeMargin(cost, price);
  const tone = marginTone(margin);
  const styles = {
    good: "bg-emerald-50 text-emerald-700",
    ok: "bg-amber-50 text-amber-700",
    low: "bg-rose-50 text-rose-600",
  }[tone];
  return (
    <div className="flex flex-col items-start">
      <span
        className={cn(
          "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold tabular",
          styles
        )}
      >
        {margin.toLocaleString("pt-BR", { minimumFractionDigits: 1 })}%
      </span>
      <span className="mt-0.5 text-[11px] text-ink-400">
        +{formatBRL(computeProfit(cost, price))}/1k
      </span>
    </div>
  );
}
