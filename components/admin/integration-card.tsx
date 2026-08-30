"use client";

import * as React from "react";
import { RefreshCw, Wifi, CheckCircle2, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface IntegrationStat {
  label: string;
  value: string;
}

export function IntegrationCard({
  name,
  category,
  monogram,
  monogramClass,
  stats,
  canSync = true,
}: {
  name: string;
  category: string;
  monogram: string;
  monogramClass: string;
  stats: IntegrationStat[];
  canSync?: boolean;
}) {
  const [testing, setTesting] = React.useState(false);
  const [tested, setTested] = React.useState<string | null>(null);
  const [syncing, setSyncing] = React.useState(false);
  const [synced, setSynced] = React.useState<string | null>(null);

  const test = () => {
    setTesting(true);
    setTested(null);
    setTimeout(() => {
      setTesting(false);
      setTested(`Conexão OK · ${Math.floor(180 + Math.random() * 120)}ms`);
    }, 1100);
  };

  const sync = () => {
    setSyncing(true);
    setSynced(null);
    setTimeout(() => {
      setSyncing(false);
      setSynced(
        `${Math.floor(120 + Math.random() * 60)} serviços sincronizados agora`
      );
    }, 1400);
  };

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-xl font-display text-sm font-bold text-white",
              monogramClass
            )}
          >
            {monogram}
          </span>
          <div>
            <p className="font-semibold text-ink-900">{name}</p>
            <p className="text-xs text-ink-400">{category}</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Conectado
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-[11px] text-ink-400">{s.label}</p>
            <p className="mt-0.5 text-sm font-semibold tabular text-ink-900">
              {s.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="secondary" size="sm" onClick={test} disabled={testing}>
          {testing ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Wifi className="h-4 w-4" />
          )}
          Testar conexão
        </Button>
        {canSync && (
          <Button variant="secondary" size="sm" onClick={sync} disabled={syncing}>
            <RefreshCw className={cn("h-4 w-4", syncing && "animate-spin")} />
            Sincronizar serviços
          </Button>
        )}
      </div>

      {(tested || synced) && (
        <div className="mt-3 space-y-1.5">
          {tested && (
            <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" /> {tested}
            </p>
          )}
          {synced && (
            <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" /> {synced}
            </p>
          )}
        </div>
      )}
    </Card>
  );
}
