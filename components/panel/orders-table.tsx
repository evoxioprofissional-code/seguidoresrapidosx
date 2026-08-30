"use client";

import * as React from "react";
import Link from "next/link";
import {
  Eye,
  MoreHorizontal,
  RefreshCw,
  XCircle,
  PackageOpen,
  CheckCircle2,
  Loader,
} from "lucide-react";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
  DropdownTrigger,
} from "@/components/ui/dropdown";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusBadge } from "@/components/panel/status-badge";
import { OrderProgress } from "@/components/panel/order-progress";
import { OrderDetailDialog } from "@/components/panel/order-detail-dialog";
import { PlatformChip } from "@/components/brand/platform";
import { useDemo } from "@/lib/store";
import { formatBRL, formatNumber, timeAgo } from "@/lib/format";
import type { Order, OrderStatus } from "@/lib/types";

const ADMIN_STATUS: { status: OrderStatus; label: string }[] = [
  { status: "processando", label: "Processando" },
  { status: "concluido", label: "Concluído" },
  { status: "parcial", label: "Parcial" },
  { status: "cancelado", label: "Cancelado" },
];

export function OrdersTable({
  orders,
  variant = "user",
}: {
  orders: Order[];
  variant?: "user" | "admin";
}) {
  const [selected, setSelected] = React.useState<Order | null>(null);
  const [open, setOpen] = React.useState(false);
  const requestRefill = useDemo((s) => s.requestRefill);
  const cancelOrder = useDemo((s) => s.cancelOrder);
  const setOrderStatus = useDemo((s) => s.setOrderStatus);

  const openDetail = (o: Order) => {
    setSelected(o);
    setOpen(true);
  };

  if (orders.length === 0) {
    return (
      <EmptyState
        icon={PackageOpen}
        title="Nenhum pedido por aqui"
        description="Quando você fizer um pedido, ele aparece nesta lista com o status atualizado em tempo real."
        action={
          <Button asChild>
            <Link href="/servicos">Explorar serviços</Link>
          </Button>
        }
      />
    );
  }

  const RowActions = ({ o }: { o: Order }) => {
    const canRefill =
      o.refillEligible && ["concluido", "parcial"].includes(o.status);
    const canCancel = ["pendente", "processando"].includes(o.status);
    return (
      <Dropdown>
        <DropdownTrigger asChild>
          <button
            className="rounded-lg p-1.5 text-ink-400 transition-colors hover:bg-ink-900/[0.05] hover:text-ink-900"
            aria-label="Ações do pedido"
          >
            <MoreHorizontal className="h-[18px] w-[18px]" />
          </button>
        </DropdownTrigger>
        <DropdownContent>
          <DropdownItem onSelect={() => openDetail(o)}>
            <Eye className="h-4 w-4" /> Ver detalhes
          </DropdownItem>
          {variant === "user" && (
            <>
              <DropdownItem
                disabled={!canRefill}
                onSelect={() => canRefill && requestRefill(o.id)}
              >
                <RefreshCw className="h-4 w-4" /> Solicitar reposição
              </DropdownItem>
              <DropdownSeparator />
              <DropdownItem
                danger
                disabled={!canCancel}
                onSelect={() => canCancel && cancelOrder(o.id)}
              >
                <XCircle className="h-4 w-4" /> Cancelar
              </DropdownItem>
            </>
          )}
          {variant === "admin" && (
            <>
              <DropdownSeparator />
              <DropdownLabel>Atualizar status</DropdownLabel>
              {ADMIN_STATUS.map((s) => (
                <DropdownItem
                  key={s.status}
                  onSelect={() => setOrderStatus(o.id, s.status)}
                >
                  {s.status === "concluido" ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : s.status === "cancelado" ? (
                    <XCircle className="h-4 w-4" />
                  ) : (
                    <Loader className="h-4 w-4" />
                  )}
                  {s.label}
                </DropdownItem>
              ))}
            </>
          )}
        </DropdownContent>
      </Dropdown>
    );
  };

  return (
    <>
      {/* Desktop */}
      <div className="scroll-slim hidden overflow-x-auto md:block">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs font-medium uppercase tracking-wide text-ink-400">
              <th className="px-4 py-3 font-medium">Pedido</th>
              {variant === "admin" && (
                <th className="px-4 py-3 font-medium">Cliente</th>
              )}
              <th className="px-4 py-3 font-medium">Quantidade</th>
              <th className="px-4 py-3 font-medium">Valor</th>
              <th className="px-4 py-3 font-medium">Progresso</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Data</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr
                key={o.id}
                className="border-b border-line transition-colors last:border-0 hover:bg-paper/60"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <PlatformChip platform={o.platform} className="h-9 w-9" />
                    <div className="min-w-0">
                      <button
                        onClick={() => openDetail(o)}
                        className="block max-w-[220px] truncate text-left font-medium text-ink-900 hover:text-cobalt-600"
                      >
                        {o.serviceName}
                      </button>
                      <span className="font-mono text-xs text-ink-400">
                        {o.id}
                      </span>
                    </div>
                  </div>
                </td>
                {variant === "admin" && (
                  <td className="px-4 py-3 text-ink-600">{o.userName}</td>
                )}
                <td className="px-4 py-3 tabular text-ink-700">
                  {formatNumber(o.quantity)}
                </td>
                <td className="px-4 py-3 font-medium tabular text-ink-900">
                  {formatBRL(o.charge)}
                </td>
                <td className="px-4 py-3">
                  <OrderProgress order={o} />
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={o.status} />
                </td>
                <td className="px-4 py-3 text-ink-400">
                  {timeAgo(o.createdAt)}
                </td>
                <td className="px-4 py-3 text-right">
                  <RowActions o={o} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile */}
      <div className="space-y-3 md:hidden">
        {orders.map((o) => (
          <div
            key={o.id}
            className="rounded-xl border border-line bg-surface p-4 shadow-xs"
          >
            <div className="flex items-start gap-3">
              <PlatformChip platform={o.platform} className="h-9 w-9" />
              <div className="min-w-0 flex-1">
                <button
                  onClick={() => openDetail(o)}
                  className="block truncate text-left font-medium text-ink-900"
                >
                  {o.serviceName}
                </button>
                <span className="font-mono text-xs text-ink-400">{o.id}</span>
                {variant === "admin" && (
                  <span className="block text-xs text-ink-400">
                    {o.userName}
                  </span>
                )}
              </div>
              <RowActions o={o} />
            </div>
            <div className="mt-3 flex items-center justify-between gap-3">
              <StatusBadge status={o.status} />
              <span className="font-medium tabular text-ink-900">
                {formatBRL(o.charge)}
              </span>
            </div>
            <div className="mt-3">
              <OrderProgress order={o} />
            </div>
          </div>
        ))}
      </div>

      <OrderDetailDialog
        order={selected}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  );
}
