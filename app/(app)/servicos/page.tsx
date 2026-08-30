"use client";

import * as React from "react";
import { Search, SearchX } from "lucide-react";
import { PageHeader } from "@/components/panel/page-header";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { ServiceCard } from "@/components/panel/service-card";
import { OrderFlowDialog } from "@/components/panel/order-flow-dialog";
import { useDemo } from "@/lib/store";
import { useLoading } from "@/lib/use-loading";
import { PLATFORM_LABEL, CATEGORY_LABEL } from "@/lib/mock";
import type { Platform, Service, ServiceCategory } from "@/lib/types";

const platformOptions = [
  { value: "todas", label: "Todas as plataformas" },
  ...(Object.keys(PLATFORM_LABEL) as Platform[]).map((p) => ({
    value: p,
    label: PLATFORM_LABEL[p],
  })),
];

const categoryOptions = [
  { value: "todas", label: "Todas as categorias" },
  ...(Object.keys(CATEGORY_LABEL) as ServiceCategory[]).map((c) => ({
    value: c,
    label: CATEGORY_LABEL[c],
  })),
];

export default function ServicosPage() {
  const loading = useLoading();
  const services = useDemo((s) => s.services);
  const [q, setQ] = React.useState("");
  const [platform, setPlatform] = React.useState("todas");
  const [category, setCategory] = React.useState("todas");
  const [selected, setSelected] = React.useState<Service | null>(null);
  const [open, setOpen] = React.useState(false);

  const list = services
    .filter((s) => s.active)
    .filter((s) => (platform === "todas" ? true : s.platform === platform))
    .filter((s) => (category === "todas" ? true : s.category === category))
    .filter((s) =>
      q.trim()
        ? (s.name + s.description).toLowerCase().includes(q.toLowerCase())
        : true
    );

  const buy = (s: Service) => {
    setSelected(s);
    setOpen(true);
  };

  const clear = () => {
    setQ("");
    setPlatform("todas");
    setCategory("todas");
  };

  return (
    <div>
      <PageHeader
        title="Serviços"
        description="Escolha um serviço, informe o link e a quantidade. O preço é calculado na hora."
      />

      {/* Filtros */}
      <div className="mb-6 flex flex-col gap-3 rounded-xl border border-line bg-surface p-3 shadow-xs sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <Input
            placeholder="Buscar serviço..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:flex sm:w-auto">
          <Select
            options={platformOptions}
            value={platform}
            onValueChange={setPlatform}
            ariaLabel="Filtrar por plataforma"
            className="sm:w-52"
          />
          <Select
            options={categoryOptions}
            value={category}
            onValueChange={setCategory}
            ariaLabel="Filtrar por categoria"
            className="sm:w-52"
          />
        </div>
      </div>

      {loading ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-[236px] rounded-2xl" />
          ))}
        </div>
      ) : list.length === 0 ? (
        <div className="rounded-2xl border border-line bg-surface">
          <EmptyState
            icon={SearchX}
            title="Nenhum serviço encontrado"
            description="Tente ajustar a busca ou remover os filtros para ver mais opções do catálogo."
            action={
              <Button variant="secondary" onClick={clear}>
                Limpar filtros
              </Button>
            }
          />
        </div>
      ) : (
        <>
          <p className="mb-4 text-sm text-ink-400">
            {list.length}{" "}
            {list.length === 1 ? "serviço disponível" : "serviços disponíveis"}
          </p>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {list.map((s) => (
              <ServiceCard key={s.id} service={s} onBuy={buy} />
            ))}
          </div>
        </>
      )}

      <OrderFlowDialog service={selected} open={open} onOpenChange={setOpen} />
    </div>
  );
}
