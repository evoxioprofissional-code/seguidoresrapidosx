"use client";

import * as React from "react";
import { Search, Percent, Power, PowerOff, Check } from "lucide-react";
import { PageHeader } from "@/components/panel/page-header";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { PlatformChip } from "@/components/brand/platform";
import {
  ModeSelect,
  ParamInput,
  MarginPill,
} from "@/components/admin/pricing-controls";
import { BulkMarkupDialog } from "@/components/admin/bulk-markup-dialog";
import { useDemo } from "@/lib/store";
import { useLoading } from "@/lib/use-loading";
import { PLATFORM_LABEL, CATEGORY_LABEL } from "@/lib/mock";
import { computeMargin } from "@/lib/pricing";
import { formatBRL } from "@/lib/format";
import type { Platform } from "@/lib/types";
import { cn } from "@/lib/utils";

const platformOptions = [
  { value: "todas", label: "Todas as plataformas" },
  ...(Object.keys(PLATFORM_LABEL) as Platform[]).map((p) => ({
    value: p,
    label: PLATFORM_LABEL[p],
  })),
];

function Checkbox({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onChange}
      aria-label={label}
      aria-pressed={checked}
      className={cn(
        "flex h-[18px] w-[18px] items-center justify-center rounded-[5px] border transition-colors",
        checked
          ? "border-cobalt-600 bg-cobalt-600 text-white"
          : "border-line bg-surface hover:border-ink-400/50"
      )}
    >
      {checked && <Check className="h-3 w-3" />}
    </button>
  );
}

export default function AdminServicosPage() {
  const loading = useLoading();
  const services = useDemo((s) => s.services);
  const toggleActive = useDemo((s) => s.toggleServiceActive);
  const setServicesActive = useDemo((s) => s.setServicesActive);

  const [q, setQ] = React.useState("");
  const [platform, setPlatform] = React.useState("todas");
  const [selected, setSelected] = React.useState<string[]>([]);
  const [bulkOpen, setBulkOpen] = React.useState(false);

  const list = services
    .filter((s) => (platform === "todas" ? true : s.platform === platform))
    .filter((s) =>
      q.trim() ? s.name.toLowerCase().includes(q.toLowerCase()) : true
    );

  const activeCount = services.filter((s) => s.active).length;
  const avgMargin =
    services.length === 0
      ? 0
      : Math.round(
          (services.reduce((a, s) => a + computeMargin(s.cost, s.price), 0) /
            services.length) *
            10
        ) / 10;

  const allSelected = list.length > 0 && selected.length === list.length;
  const toggleAll = () =>
    setSelected(allSelected ? [] : list.map((s) => s.id));
  const toggleOne = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  return (
    <div>
      <PageHeader
        title="Serviços e preços"
        description="Defina custo, modo de precificação e ative serviços. Margem e preço final recalculam ao vivo."
      />

      {/* Resumo */}
      <div className="mb-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Serviços no catálogo", value: String(services.length) },
          { label: "Ativos", value: String(activeCount) },
          { label: "Inativos", value: String(services.length - activeCount) },
          { label: "Margem média", value: `${avgMargin}%`, accent: true },
        ].map((s) => (
          <Card key={s.label} className="p-4">
            {loading ? (
              <Skeleton className="h-10" />
            ) : (
              <>
                <p className="text-xs text-ink-400">{s.label}</p>
                <p
                  className={cn(
                    "mt-1 font-display text-2xl font-bold tabular",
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

      {/* Toolbar */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <Input
            placeholder="Buscar serviço..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select
          options={platformOptions}
          value={platform}
          onValueChange={setPlatform}
          ariaLabel="Filtrar por plataforma"
          className="sm:w-56"
        />
      </div>

      {/* Barra de ações em lote */}
      {selected.length > 0 && (
        <div className="mb-3 flex flex-wrap items-center gap-2 rounded-xl border border-cobalt-600/30 bg-cobalt-50 px-4 py-2.5">
          <span className="text-sm font-medium text-cobalt-700">
            {selected.length} selecionado{selected.length > 1 ? "s" : ""}
          </span>
          <div className="ml-auto flex flex-wrap gap-2">
            <Button size="sm" variant="secondary" onClick={() => setBulkOpen(true)}>
              <Percent className="h-4 w-4" /> Aplicar markup
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                setServicesActive(selected, true);
                setSelected([]);
              }}
            >
              <Power className="h-4 w-4" /> Ativar
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                setServicesActive(selected, false);
                setSelected([]);
              }}
            >
              <PowerOff className="h-4 w-4" /> Desativar
            </Button>
          </div>
        </div>
      )}

      <Card className="overflow-hidden">
        {loading ? (
          <div className="space-y-2 p-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-14" />
            ))}
          </div>
        ) : (
          <>
            {/* Desktop */}
            <div className="scroll-slim hidden overflow-x-auto lg:block">
              <table className="w-full min-w-[900px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-line bg-paper/50 text-left text-xs font-medium uppercase tracking-wide text-ink-400">
                    <th className="w-10 px-4 py-3">
                      <Checkbox
                        checked={allSelected}
                        onChange={toggleAll}
                        label="Selecionar todos"
                      />
                    </th>
                    <th className="px-4 py-3 font-medium">Serviço</th>
                    <th className="px-4 py-3 font-medium">Custo /1k</th>
                    <th className="px-4 py-3 font-medium">Precificação</th>
                    <th className="px-4 py-3 font-medium">Parâmetro</th>
                    <th className="px-4 py-3 font-medium">Preço final</th>
                    <th className="px-4 py-3 font-medium">Margem</th>
                    <th className="px-4 py-3 font-medium">Ativo</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((s) => (
                    <tr
                      key={s.id}
                      className={cn(
                        "border-b border-line transition-colors last:border-0 hover:bg-paper/50",
                        !s.active && "opacity-60"
                      )}
                    >
                      <td className="px-4 py-3">
                        <Checkbox
                          checked={selected.includes(s.id)}
                          onChange={() => toggleOne(s.id)}
                          label={`Selecionar ${s.name}`}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <PlatformChip platform={s.platform} className="h-9 w-9" />
                          <div className="min-w-0">
                            <p className="max-w-[240px] truncate font-medium text-ink-900">
                              {s.name}
                            </p>
                            <p className="text-xs text-ink-400">
                              {PLATFORM_LABEL[s.platform]} ·{" "}
                              {CATEGORY_LABEL[s.category]}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 tabular text-ink-600">
                        {formatBRL(s.cost)}
                      </td>
                      <td className="px-4 py-3">
                        <ModeSelect service={s} />
                      </td>
                      <td className="px-4 py-3">
                        <ParamInput service={s} />
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-display text-base font-bold tabular text-ink-900">
                          {formatBRL(s.price)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <MarginPill cost={s.cost} price={s.price} />
                      </td>
                      <td className="px-4 py-3">
                        <Switch
                          checked={s.active}
                          onCheckedChange={() => toggleActive(s.id)}
                          aria-label={`Ativar ${s.name}`}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile / tablet */}
            <div className="space-y-3 p-3 lg:hidden">
              {list.map((s) => (
                <div
                  key={s.id}
                  className={cn(
                    "rounded-xl border border-line p-4",
                    !s.active && "opacity-60"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <Checkbox
                      checked={selected.includes(s.id)}
                      onChange={() => toggleOne(s.id)}
                      label={`Selecionar ${s.name}`}
                    />
                    <PlatformChip platform={s.platform} className="h-9 w-9" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-ink-900">
                        {s.name}
                      </p>
                      <p className="text-xs text-ink-400">
                        Custo {formatBRL(s.cost)}/1k
                      </p>
                    </div>
                    <Switch
                      checked={s.active}
                      onCheckedChange={() => toggleActive(s.id)}
                      aria-label={`Ativar ${s.name}`}
                    />
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <ModeSelect service={s} />
                    <ParamInput service={s} />
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
                    <div>
                      <p className="text-[11px] text-ink-400">Preço final</p>
                      <p className="font-display text-lg font-bold tabular text-ink-900">
                        {formatBRL(s.price)}
                      </p>
                    </div>
                    <MarginPill cost={s.cost} price={s.price} />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </Card>

      <BulkMarkupDialog
        ids={selected}
        open={bulkOpen}
        onOpenChange={setBulkOpen}
        onApplied={() => setSelected([])}
      />
    </div>
  );
}
