"use client";

import * as React from "react";
import { RefreshCw, XCircle, ExternalLink } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/panel/status-badge";
import { OrderProgress } from "@/components/panel/order-progress";
import { PlatformChip } from "@/components/brand/platform";
import { useDemo } from "@/lib/store";
import { formatBRL, formatDateTime, formatNumber } from "@/lib/format";
import type { Order } from "@/lib/types";

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-line py-2.5 last:border-0">
      <span className="text-sm text-ink-400">{label}</span>
      <span className="text-sm font-medium text-ink-900">{value}</span>
    </div>
  );
}

export function OrderDetailDialog({
  order,
  open,
  onOpenChange,
}: {
  order: Order | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const requestRefill = useDemo((s) => s.requestRefill);
  const cancelOrder = useDemo((s) => s.cancelOrder);
  // pega a versão viva do pedido no store
  const live = useDemo((s) => s.orders.find((o) => o.id === order?.id)) ?? order;

  if (!live) return null;

  const canRefill =
    live.refillEligible && ["concluido", "parcial"].includes(live.status);
  const canCancel = ["pendente", "processando"].includes(live.status);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title={`Pedido ${live.id}`} description={live.serviceName}>
        <div className="px-6 py-5">
          <div className="flex items-center gap-3">
            <PlatformChip platform={live.platform} className="h-11 w-11" />
            <div className="min-w-0 flex-1">
              <a
                href="#"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-cobalt-600 hover:underline"
              >
                <span className="truncate">{live.link}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
            <StatusBadge status={live.status} />
          </div>

          <div className="mt-4 rounded-xl border border-line bg-paper p-4">
            <OrderProgress order={live} />
          </div>

          <div className="mt-4">
            <Row label="Quantidade" value={formatNumber(live.quantity)} />
            <Row
              label="Contagem inicial"
              value={formatNumber(live.startCount)}
            />
            <Row label="Restante" value={formatNumber(live.remains)} />
            <Row label="Valor cobrado" value={formatBRL(live.charge)} />
            <Row label="Reposição" value={live.refillEligible ? "Sim" : "Não"} />
            <Row label="Criado em" value={formatDateTime(live.createdAt)} />
          </div>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <Button
              variant="secondary"
              className="flex-1"
              disabled={!canRefill}
              onClick={() => requestRefill(live.id)}
            >
              <RefreshCw className="h-4 w-4" />
              Solicitar reposição
            </Button>
            <Button
              variant="secondary"
              className="flex-1 text-rose-600 hover:border-rose-500/40 hover:bg-rose-50"
              disabled={!canCancel}
              onClick={() => cancelOrder(live.id)}
            >
              <XCircle className="h-4 w-4" />
              Cancelar pedido
            </Button>
          </div>
          {!canRefill && !canCancel && (
            <p className="mt-3 text-center text-xs text-ink-400">
              Este pedido não tem ações disponíveis no momento.
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
