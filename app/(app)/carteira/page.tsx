"use client";

import * as React from "react";
import {
  Plus,
  ArrowDownLeft,
  ArrowUpRight,
  RotateCcw,
  SlidersHorizontal,
  Wallet as WalletIcon,
} from "lucide-react";
import { PageHeader } from "@/components/panel/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { AddFundsDialog } from "@/components/panel/add-funds-dialog";
import { useDemo } from "@/lib/store";
import { useLoading } from "@/lib/use-loading";
import { formatBRL, formatDateTime } from "@/lib/format";
import type { Transaction, TxType } from "@/lib/types";
import { cn } from "@/lib/utils";

const txIcon: Record<TxType, React.ComponentType<{ className?: string }>> = {
  deposito: ArrowDownLeft,
  compra: ArrowUpRight,
  estorno: RotateCcw,
  ajuste: SlidersHorizontal,
};

function TxRow({ tx }: { tx: Transaction }) {
  const Icon = txIcon[tx.type];
  const positive = tx.amount >= 0;
  return (
    <div className="flex items-center gap-3 border-b border-line py-3.5 last:border-0">
      <span
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
          positive ? "bg-emerald-50 text-emerald-600" : "bg-ink-900/[0.05] text-ink-600"
        )}
      >
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-ink-900">
          {tx.description}
        </p>
        <p className="text-xs text-ink-400">{formatDateTime(tx.createdAt)}</p>
      </div>
      {tx.status === "pendente" && (
        <Badge tone="amber" className="hidden sm:inline-flex">
          Pendente
        </Badge>
      )}
      <span
        className={cn(
          "shrink-0 text-sm font-semibold tabular",
          positive ? "text-emerald-600" : "text-ink-900"
        )}
      >
        {positive ? "+" : "−"}
        {formatBRL(Math.abs(tx.amount))}
      </span>
    </div>
  );
}

export default function CarteiraPage() {
  const loading = useLoading();
  const balance = useDemo((s) => s.balance);
  const transactions = useDemo((s) => s.transactions);
  const [open, setOpen] = React.useState(false);

  const deposited = transactions
    .filter((t) => t.type === "deposito" && t.status === "confirmado")
    .reduce((a, b) => a + b.amount, 0);
  const spent = transactions
    .filter((t) => t.type === "compra")
    .reduce((a, b) => a + Math.abs(b.amount), 0);
  const refunded = transactions
    .filter((t) => t.type === "estorno")
    .reduce((a, b) => a + b.amount, 0);

  return (
    <div>
      <PageHeader
        title="Carteira"
        description="Adicione saldo via PIX e acompanhe todas as suas movimentações."
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" />
            Adicionar saldo
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Card de saldo */}
        <div className="relative overflow-hidden rounded-md bg-navy-950 p-6 text-white shadow-card lg:col-span-1">
          <div className="grid-dots absolute inset-0 opacity-60" aria-hidden />
          <div className="relative">
            <div className="flex items-center gap-2 text-white/60">
              <WalletIcon className="h-4 w-4" />
              <span className="text-sm">Saldo disponível</span>
            </div>
            <p className="mt-2 font-display text-4xl font-bold tabular">
              {formatBRL(balance)}
            </p>
            <Button
              className="mt-5 w-full bg-cobalt-600 hover:bg-cobalt-500"
              onClick={() => setOpen(true)}
            >
              <Plus className="h-4 w-4" />
              Recarregar via PIX
            </Button>
            <p className="mt-3 text-center text-xs text-white/50">
              Aprovação na hora · sem taxas
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-2">
          {[
            { label: "Total depositado", value: deposited, tone: "text-ink-900" },
            { label: "Total gasto", value: spent, tone: "text-ink-900" },
            { label: "Estornos", value: refunded, tone: "text-emerald-600" },
          ].map((s) => (
            <Card key={s.label} className="p-5">
              {loading ? (
                <Skeleton className="h-12" />
              ) : (
                <>
                  <p className="text-sm text-ink-400">{s.label}</p>
                  <p
                    className={cn(
                      "mt-1.5 font-display text-2xl font-bold tabular",
                      s.tone
                    )}
                  >
                    {formatBRL(s.value)}
                  </p>
                </>
              )}
            </Card>
          ))}
          <Card className="p-5 sm:col-span-3">
            <p className="text-sm text-ink-400">Dica</p>
            <p className="mt-1 text-sm text-ink-700">
              Mantenha um saldo médio para não perder o timing de campanhas —
              pedidos com saldo em carteira começam sem espera de compensação.
            </p>
          </Card>
        </div>
      </div>

      {/* Histórico */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Histórico de transações</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-14" />
              ))}
            </div>
          ) : (
            <div>
              {transactions.map((t) => (
                <TxRow key={t.id} tx={t} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <AddFundsDialog open={open} onOpenChange={setOpen} />
    </div>
  );
}
