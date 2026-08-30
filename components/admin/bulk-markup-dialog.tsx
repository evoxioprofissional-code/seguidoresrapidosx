"use client";

import * as React from "react";
import { Percent } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { useDemo } from "@/lib/store";

export function BulkMarkupDialog({
  ids,
  open,
  onOpenChange,
  onApplied,
}: {
  ids: string[];
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onApplied: () => void;
}) {
  const update = useDemo((s) => s.updateServicePricing);
  const [markup, setMarkup] = React.useState(80);

  const apply = () => {
    ids.forEach((id) =>
      update(id, { pricingMode: "markup", pricingValue: markup })
    );
    onApplied();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        title="Aplicar markup em lote"
        description={`Definir a mesma margem de markup para ${ids.length} ${
          ids.length === 1 ? "serviço selecionado" : "serviços selecionados"
        }.`}
      >
        <div className="px-6 py-5">
          <Field
            label="Markup sobre o custo"
            htmlFor="bulk-markup"
            hint="O preço de venda de cada serviço será recalculado a partir do custo."
          >
            <div className="relative">
              <Input
                id="bulk-markup"
                type="number"
                value={markup}
                onChange={(e) => setMarkup(Number(e.target.value) || 0)}
                className="pr-9"
              />
              <Percent className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            </div>
          </Field>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {[50, 80, 120].map((p) => (
              <button
                key={p}
                onClick={() => setMarkup(p)}
                className="rounded-lg border border-line py-2 text-sm font-medium text-ink-700 hover:border-cobalt-600 hover:text-cobalt-700"
              >
                {p}%
              </button>
            ))}
          </div>

          <div className="mt-5 flex gap-2">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button className="flex-1" onClick={apply}>
              Aplicar a {ids.length}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
