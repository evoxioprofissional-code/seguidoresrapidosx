"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, Wallet, Zap, RefreshCw, AlertCircle } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { PlatformChip } from "@/components/brand/platform";
import { useDemo } from "@/lib/store";
import { formatBRL, formatNumber } from "@/lib/format";
import { PLATFORM_LABEL, CATEGORY_LABEL } from "@/lib/mock";
import type { Service } from "@/lib/types";

export function OrderFlowDialog({
  service,
  open,
  onOpenChange,
}: {
  service: Service | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const balance = useDemo((s) => s.balance);
  const createOrder = useDemo((s) => s.createOrder);
  const [link, setLink] = React.useState("");
  const [qty, setQty] = React.useState("");
  const [done, setDone] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (open) {
      setLink("");
      setQty(service ? String(service.min) : "");
      setDone(null);
    }
  }, [open, service]);

  if (!service) return null;

  const quantity = Number(qty) || 0;
  const charge = Math.round((quantity / 1000) * service.price * 100) / 100;
  const belowMin = quantity > 0 && quantity < service.min;
  const aboveMax = quantity > service.max;
  const insufficient = charge > balance;
  const linkValid = link.trim().length > 4;
  const valid =
    linkValid && quantity >= service.min && quantity <= service.max && !insufficient;

  const confirm = () => {
    const order = createOrder({ service, link: link.trim(), quantity, charge });
    setDone(order.id);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        title={done ? "Pedido criado!" : "Novo pedido"}
        description={done ? undefined : service.name}
      >
        {done ? (
          <div className="px-6 py-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50">
              <CheckCircle2 className="h-7 w-7 text-emerald-600" />
            </div>
            <p className="mt-4 text-[15px] font-semibold text-ink-900">
              Seu pedido{" "}
              <span className="font-mono text-cobalt-600">{done}</span> foi
              criado
            </p>
            <p className="mx-auto mt-1 max-w-xs text-sm text-ink-400">
              Já entrou na fila de processamento. Acompanhe o progresso em tempo
              real na página de pedidos.
            </p>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
              <Button asChild>
                <Link href="/pedidos">Ver meus pedidos</Link>
              </Button>
              <Button variant="secondary" onClick={() => setDone(null)}>
                Fazer outro pedido
              </Button>
            </div>
          </div>
        ) : (
          <div className="px-6 py-5">
            <div className="flex items-center gap-3 rounded-xl border border-line bg-paper p-3">
              <PlatformChip platform={service.platform} className="h-11 w-11" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink-900">
                  {service.name}
                </p>
                <p className="text-xs text-ink-400">
                  {PLATFORM_LABEL[service.platform]} ·{" "}
                  {CATEGORY_LABEL[service.category]}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-ink-400">por 1k</p>
                <p className="font-semibold text-ink-900">
                  {formatBRL(service.price)}
                </p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-400">
              <span className="inline-flex items-center gap-1">
                <Zap className="h-3.5 w-3.5 text-cobalt-600" /> {service.speed}
              </span>
              {service.refill && (
                <span className="inline-flex items-center gap-1">
                  <RefreshCw className="h-3.5 w-3.5 text-emerald-600" /> Com
                  reposição
                </span>
              )}
            </div>

            <div className="mt-5 space-y-4">
              <Field
                label="Link do perfil ou publicação"
                htmlFor="of-link"
                error={
                  link && !linkValid ? "Informe um link válido." : undefined
                }
              >
                <Input
                  id="of-link"
                  placeholder="https://instagram.com/seuperfil"
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                />
              </Field>

              <Field
                label="Quantidade"
                htmlFor="of-qty"
                hint={`Mínimo ${formatNumber(service.min)} · Máximo ${formatNumber(
                  service.max
                )}`}
                error={
                  belowMin
                    ? `A quantidade mínima é ${formatNumber(service.min)}.`
                    : aboveMax
                      ? `A quantidade máxima é ${formatNumber(service.max)}.`
                      : undefined
                }
              >
                <Input
                  id="of-qty"
                  type="number"
                  inputMode="numeric"
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                />
              </Field>
            </div>

            <div className="mt-5 rounded-xl border border-line bg-paper p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-600">Total do pedido</span>
                <span className="font-display text-2xl font-bold tabular text-ink-900">
                  {formatBRL(charge)}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-ink-400">
                <span className="inline-flex items-center gap-1.5">
                  <Wallet className="h-3.5 w-3.5" /> Saldo: {formatBRL(balance)}
                </span>
                <span>
                  Após o pedido: {formatBRL(Math.max(0, balance - charge))}
                </span>
              </div>
              {insufficient && (
                <div className="mt-3 flex items-center gap-2 rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-600">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  Saldo insuficiente.{" "}
                  <Link href="/carteira" className="underline">
                    Adicionar saldo
                  </Link>
                </div>
              )}
            </div>

            <div className="mt-5 flex gap-2">
              <Button variant="secondary" className="flex-1" onClick={() => onOpenChange(false)}>
                Cancelar
              </Button>
              <Button className="flex-1" disabled={!valid} onClick={confirm}>
                Confirmar pedido
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
