import type { OrderStatus } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const MAP: Record<
  OrderStatus,
  { label: string; tone: "amber" | "cobalt" | "emerald" | "coral" | "rose"; dot: string }
> = {
  pendente: { label: "Pendente", tone: "amber", dot: "bg-amber-600" },
  processando: { label: "Processando", tone: "cobalt", dot: "bg-cobalt-600" },
  concluido: { label: "Concluído", tone: "emerald", dot: "bg-emerald-600" },
  parcial: { label: "Parcial", tone: "coral", dot: "bg-coral-500" },
  cancelado: { label: "Cancelado", tone: "rose", dot: "bg-rose-500" },
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  const s = MAP[status];
  return (
    <Badge tone={s.tone} className="gap-1.5">
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          s.dot,
          status === "processando" && "animate-pulse"
        )}
      />
      {s.label}
    </Badge>
  );
}

export const ORDER_STATUS_OPTIONS: { value: OrderStatus; label: string }[] = [
  { value: "pendente", label: "Pendente" },
  { value: "processando", label: "Processando" },
  { value: "concluido", label: "Concluído" },
  { value: "parcial", label: "Parcial" },
  { value: "cancelado", label: "Cancelado" },
];
