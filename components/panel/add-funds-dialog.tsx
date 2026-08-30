"use client";

import * as React from "react";
import { Check, Copy, QrCode, CheckCircle2 } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { useDemo } from "@/lib/store";
import { formatBRL } from "@/lib/format";
import { topUpPresets } from "@/lib/mock";
import { cn } from "@/lib/utils";

/** QR "fake" apenas visual — grid determinístico. */
function FakeQR({ seed = 7 }: { seed?: number }) {
  const n = 21;
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const cells: boolean[] = [];
  for (let i = 0; i < n * n; i++) cells.push(rand() > 0.5);
  const isFinder = (r: number, c: number) =>
    (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);

  return (
    <svg viewBox={`0 0 ${n} ${n}`} className="h-44 w-44" shapeRendering="crispEdges">
      <rect width={n} height={n} fill="white" />
      {cells.map((on, i) => {
        const r = Math.floor(i / n);
        const c = i % n;
        if (isFinder(r, c)) return null;
        return on ? (
          <rect key={i} x={c} y={r} width={1} height={1} fill="#0B1020" />
        ) : null;
      })}
      {/* finders */}
      {[
        [0, 0],
        [0, n - 7],
        [n - 7, 0],
      ].map(([r, c], i) => (
        <g key={i}>
          <rect x={c} y={r} width={7} height={7} fill="#0B1020" />
          <rect x={c + 1} y={r + 1} width={5} height={5} fill="white" />
          <rect x={c + 2} y={r + 2} width={3} height={3} fill="#1f5aff" />
        </g>
      ))}
    </svg>
  );
}

export function AddFundsDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const addFunds = useDemo((s) => s.addFunds);
  const [step, setStep] = React.useState<"amount" | "pix" | "done">("amount");
  const [amount, setAmount] = React.useState(100);
  const [custom, setCustom] = React.useState("");
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (open) {
      setStep("amount");
      setAmount(100);
      setCustom("");
      setCopied(false);
    }
  }, [open]);

  const value = custom ? Number(custom) || 0 : amount;
  const pixCode =
    "00020126580014br.gov.bcb.pix0136srx-" +
    Math.random().toString(36).slice(2, 10) +
    "5204000053039865802BR6009SAO PAULO62070503***6304A1B2";

  const copy = () => {
    navigator.clipboard?.writeText(pixCode).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const confirmPaid = () => {
    addFunds(value);
    setStep("done");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        title={step === "done" ? "Saldo adicionado!" : "Adicionar saldo"}
        description={
          step === "amount"
            ? "Recarregue sua carteira via PIX — o saldo cai na hora."
            : step === "pix"
              ? "Escaneie o QR Code ou copie o código PIX."
              : undefined
        }
      >
        <div className="px-6 py-5">
          {step === "amount" && (
            <>
              <div className="grid grid-cols-3 gap-2.5">
                {topUpPresets.map((p) => (
                  <button
                    key={p}
                    onClick={() => {
                      setAmount(p);
                      setCustom("");
                    }}
                    className={cn(
                      "rounded-xl border py-3 text-sm font-semibold transition-colors",
                      !custom && amount === p
                        ? "border-cobalt-600 bg-cobalt-50 text-cobalt-700"
                        : "border-line text-ink-700 hover:border-ink-400/40"
                    )}
                  >
                    {formatBRL(p)}
                  </button>
                ))}
              </div>
              <div className="mt-4">
                <Field label="Ou digite outro valor" htmlFor="af-custom">
                  <div className="relative">
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-ink-400">
                      R$
                    </span>
                    <Input
                      id="af-custom"
                      type="number"
                      inputMode="numeric"
                      placeholder="0,00"
                      value={custom}
                      onChange={(e) => setCustom(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </Field>
              </div>
              <Button
                className="mt-5 w-full"
                size="lg"
                disabled={value < 10}
                onClick={() => setStep("pix")}
              >
                Gerar PIX de {formatBRL(value)}
              </Button>
              <p className="mt-2 text-center text-xs text-ink-400">
                Valor mínimo de recarga: R$ 10,00
              </p>
            </>
          )}

          {step === "pix" && (
            <>
              <div className="flex flex-col items-center">
                <div className="rounded-2xl border border-line p-3">
                  <FakeQR />
                </div>
                <p className="mt-3 text-sm text-ink-400">
                  Valor:{" "}
                  <span className="font-semibold text-ink-900">
                    {formatBRL(value)}
                  </span>
                </p>
              </div>

              <div className="mt-4">
                <p className="mb-1.5 text-[13px] font-medium text-ink-600">
                  PIX copia e cola
                </p>
                <div className="flex items-center gap-2 rounded-xl border border-line bg-paper p-2 pl-3">
                  <QrCode className="h-4 w-4 shrink-0 text-ink-400" />
                  <span className="flex-1 truncate font-mono text-xs text-ink-600">
                    {pixCode}
                  </span>
                  <Button size="sm" variant="secondary" onClick={copy}>
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    {copied ? "Copiado" : "Copiar"}
                  </Button>
                </div>
              </div>

              <ol className="mt-4 space-y-1.5 text-xs text-ink-400">
                <li>1. Abra o app do seu banco e escolha pagar com PIX.</li>
                <li>2. Escaneie o QR Code ou cole o código copia e cola.</li>
                <li>3. Confirme o pagamento — o saldo entra automaticamente.</li>
              </ol>

              <div className="mt-5 flex gap-2">
                <Button
                  variant="secondary"
                  className="flex-1"
                  onClick={() => setStep("amount")}
                >
                  Voltar
                </Button>
                <Button className="flex-1" onClick={confirmPaid}>
                  Já paguei
                </Button>
              </div>
            </>
          )}

          {step === "done" && (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50">
                <CheckCircle2 className="h-7 w-7 text-emerald-600" />
              </div>
              <p className="mt-4 text-[15px] font-semibold text-ink-900">
                {formatBRL(value)} adicionados à sua carteira
              </p>
              <p className="mx-auto mt-1 max-w-xs text-sm text-ink-400">
                Seu saldo já está disponível para novos pedidos.
              </p>
              <Button className="mt-6 w-full" onClick={() => onOpenChange(false)}>
                Concluir
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
