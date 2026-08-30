import type { Order } from "@/lib/types";
import { cn } from "@/lib/utils";

export function orderProgress(o: Order) {
  if (o.status === "cancelado") return 0;
  if (o.status === "concluido") return 100;
  const delivered = o.quantity - o.remains;
  return Math.max(0, Math.min(100, Math.round((delivered / o.quantity) * 100)));
}

export function OrderProgress({
  order,
  className,
}: {
  order: Order;
  className?: string;
}) {
  const pct = orderProgress(order);
  const tone =
    order.status === "concluido"
      ? "bg-emerald-600"
      : order.status === "parcial"
        ? "bg-coral-500"
        : order.status === "cancelado"
          ? "bg-rose-500"
          : "bg-cobalt-600";
  return (
    <div className={cn("min-w-[120px]", className)}>
      <div className="flex justify-between text-[11px] text-ink-400">
        <span>{pct}%</span>
        <span className="tabular">{order.remains.toLocaleString("pt-BR")} rest.</span>
      </div>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink-900/10">
        <div
          className={cn("h-full rounded-full", tone)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
