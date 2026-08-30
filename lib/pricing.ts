import type { PricingMode } from "@/lib/types";

/** Preço de venda por 1k a partir do custo + modo de precificação. */
export function computePrice(
  cost: number,
  mode: PricingMode,
  value: number
): number {
  switch (mode) {
    case "fixed":
      return Math.max(0, value);
    case "markup":
      return round2(cost * (1 + value / 100));
    case "multiplier":
      return round2(cost * value);
    default:
      return cost;
  }
}

/** Margem bruta em % sobre o preço de venda. */
export function computeMargin(cost: number, price: number): number {
  if (price <= 0) return 0;
  return round1(((price - cost) / price) * 100);
}

/** Lucro por 1k. */
export function computeProfit(cost: number, price: number): number {
  return round2(price - cost);
}

export const PRICING_MODE_LABEL: Record<PricingMode, string> = {
  fixed: "Preço fixo",
  markup: "Markup %",
  multiplier: "Multiplicador",
};

function round2(n: number) {
  return Math.round(n * 100) / 100;
}
function round1(n: number) {
  return Math.round(n * 10) / 10;
}

export function marginTone(margin: number): "good" | "ok" | "low" {
  if (margin >= 45) return "good";
  if (margin >= 25) return "ok";
  return "low";
}
