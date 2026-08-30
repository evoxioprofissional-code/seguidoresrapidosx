"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { PageHeader } from "@/components/panel/page-header";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { OrdersTable } from "@/components/panel/orders-table";
import { useDemo } from "@/lib/store";
import { useLoading } from "@/lib/use-loading";
import { formatBRL } from "@/lib/format";
import type { OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const filters: { value: OrderStatus | "todos"; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "pendente", label: "Pendente" },
  { value: "processando", label: "Processando" },
  { value: "concluido", label: "Concluído" },
  { value: "parcial", label: "Parcial" },
  { value: "cancelado", label: "Cancelado" },
];

export default function AdminPedidosPage() {
  const loading = useLoading();
  const orders = useDemo((s) => s.orders);
  const [status, setStatus] = React.useState<OrderStatus | "todos">("todos");
  const [q, setQ] = React.useState("");

  const counts = React.useMemo(() => {
    const c: Record<string, number> = { todos: orders.length };
    for (const o of orders) c[o.status] = (c[o.status] ?? 0) + 1;
    return c;
  }, [orders]);

  const list = orders
    .filter((o) => (status === "todos" ? true : o.status === status))
    .filter((o) =>
      q.trim()
        ? (o.serviceName + o.id + o.userName + o.link)
            .toLowerCase()
            .includes(q.toLowerCase())
        : true
    );

  const revenue = orders
    .filter((o) => o.status !== "cancelado")
    .reduce((a, b) => a + b.charge, 0);

  return (
    <div>
      <PageHeader
        title="Pedidos"
        description="Todos os pedidos da plataforma. Atualize o status pelo menu de cada linha."
      />

      <div className="mb-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Total de pedidos", value: String(orders.length) },
          {
            label: "Em processamento",
            value: String(
              (counts.processando ?? 0) +
                (counts.pendente ?? 0) +
                (counts.parcial ?? 0)
            ),
          },
          { label: "Concluídos", value: String(counts.concluido ?? 0) },
          { label: "Receita (bruta)", value: formatBRL(revenue), accent: true },
        ].map((s) => (
          <Card key={s.label} className="p-4">
            {loading ? (
              <Skeleton className="h-10" />
            ) : (
              <>
                <p className="text-xs text-ink-400">{s.label}</p>
                <p
                  className={cn(
                    "mt-1 font-display text-xl font-bold tabular",
                    s.accent ? "text-emerald-600" : "text-ink-900"
                  )}
                >
                  {s.value}
                </p>
              </>
            )}
          </Card>
        ))}
      </div>

      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="scroll-slim flex gap-1.5 overflow-x-auto pb-1">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setStatus(f.value)}
              aria-selected={status === f.value}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                status === f.value
                  ? "border-cobalt-600 bg-cobalt-600 text-white"
                  : "border-line bg-surface text-ink-600 hover:border-ink-400/40 hover:text-ink-900"
              )}
            >
              {f.label}
              <span
                className={cn(
                  "rounded-full px-1.5 text-xs tabular",
                  status === f.value
                    ? "bg-white/20 text-white"
                    : "bg-ink-900/[0.06] text-ink-400"
                )}
              >
                {counts[f.value] ?? 0}
              </span>
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <Input
            placeholder="Buscar por ID, cliente, serviço..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <Card className="p-2 sm:p-4">
        {loading ? (
          <div className="space-y-2 p-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-14" />
            ))}
          </div>
        ) : (
          <OrdersTable orders={list} variant="admin" />
        )}
      </Card>
    </div>
  );
}
