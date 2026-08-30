"use client";

import * as React from "react";
import { Plus, Minus } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { useDemo } from "@/lib/store";
import { formatBRL } from "@/lib/format";
import type { Account } from "@/lib/types";
import { cn } from "@/lib/utils";

export function AdjustBalanceDialog({
  user,
  open,
  onOpenChange,
}: {
  user: Account | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const adjust = useDemo((s) => s.adjustUserBalance);
  const live = useDemo((s) => s.users.find((u) => u.id === user?.id)) ?? user;
  const [mode, setMode] = React.useState<"add" | "remove">("add");
  const [amount, setAmount] = React.useState("");

  React.useEffect(() => {
    if (open) {
      setMode("add");
      setAmount("");
    }
  }, [open]);

  if (!live) return null;

  const value = Number(amount) || 0;
  const delta = mode === "add" ? value : -value;
  const after = Math.max(0, live.balance + delta);

  const apply = () => {
    adjust(live.id, delta);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        title="Ajustar saldo"
        description={`${live.name} · saldo atual ${formatBRL(live.balance)}`}
      >
        <div className="px-6 py-5">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setMode("add")}
              className={cn(
                "flex items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-medium transition-colors",
                mode === "add"
                  ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                  : "border-line text-ink-600 hover:border-ink-400/40"
              )}
            >
              <Plus className="h-4 w-4" /> Adicionar
            </button>
            <button
              onClick={() => setMode("remove")}
              className={cn(
                "flex items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-medium transition-colors",
                mode === "remove"
                  ? "border-rose-500 bg-rose-50 text-rose-600"
                  : "border-line text-ink-600 hover:border-ink-400/40"
              )}
            >
              <Minus className="h-4 w-4" /> Remover
            </button>
          </div>

          <Field label="Valor" htmlFor="adj-amount" className="mt-4">
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-ink-400">
                R$
              </span>
              <Input
                id="adj-amount"
                type="number"
                inputMode="numeric"
                placeholder="0,00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="pl-9"
              />
            </div>
          </Field>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-line bg-paper px-4 py-3 text-sm">
            <span className="text-ink-600">Saldo após o ajuste</span>
            <span className="font-display text-lg font-bold tabular text-ink-900">
              {formatBRL(after)}
            </span>
          </div>

          <div className="mt-5 flex gap-2">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button className="flex-1" disabled={value <= 0} onClick={apply}>
              Confirmar ajuste
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
