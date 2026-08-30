"use client";

import Link from "next/link";
import {
  Wallet,
  Activity,
  CheckCircle2,
  CreditCard,
  Plus,
  ArrowRight,
} from "lucide-react";
import { PageHeader } from "@/components/panel/page-header";
import { KpiCard } from "@/components/panel/kpi-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { OrdersTable } from "@/components/panel/orders-table";
import { AreaChart } from "@/components/charts/area-chart";
import { DonutChart } from "@/components/charts/donut-chart";
import { useDemo } from "@/lib/store";
import { useLoading } from "@/lib/use-loading";
import { userSpendSeries, platformShare } from "@/lib/mock";
import { formatBRL, formatBRLCompact } from "@/lib/format";

export default function DashboardPage() {
  const loading = useLoading();
  const balance = useDemo((s) => s.balance);
  const orders = useDemo((s) => s.orders);

  const mine = orders.filter((o) => o.userId === "usr_001");
  const active = mine.filter((o) =>
    ["pendente", "processando", "parcial"].includes(o.status)
  ).length;
  const latest = mine.slice(0, 5);

  return (
    <div>
      <PageHeader
        title="Bem-vindo de volta, Rafael"
        description="Aqui está o resumo da sua conta hoje, 30 de agosto."
        actions={
          <Button asChild>
            <Link href="/servicos">
              <Plus className="h-4 w-4" />
              Novo pedido
            </Link>
          </Button>
        }
      />

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-[152px]" />
          ))
        ) : (
          <>
            <KpiCard
              label="Saldo em carteira"
              value={formatBRL(balance)}
              icon={Wallet}
              accent="cobalt"
              spark={[120, 180, 90, 240, 150, 300, 260, 348]}
            />
            <KpiCard
              label="Pedidos ativos"
              value={String(active)}
              icon={Activity}
              accent="coral"
              spark={[3, 5, 4, 6, 5, 4, 5, active]}
              sparkColor="var(--coral-500)"
            />
            <KpiCard
              label="Concluídos no mês"
              value="41"
              delta={18.2}
              icon={CheckCircle2}
              accent="emerald"
              spark={[20, 24, 22, 30, 28, 35, 38, 41]}
              sparkColor="var(--emerald-600)"
            />
            <KpiCard
              label="Gasto no mês"
              value={formatBRL(1247.3)}
              delta={12.4}
              icon={CreditCard}
              accent="navy"
            />
          </>
        )}
      </div>

      {/* Gráficos */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>Gastos nos últimos 14 dias</CardTitle>
              <p className="mt-0.5 text-sm text-ink-400">
                Total investido em pedidos por dia
              </p>
            </div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              +12,4%
            </span>
          </CardHeader>
          <CardContent>
            {loading ? (
              <Skeleton className="h-[220px]" />
            ) : (
              <AreaChart data={userSpendSeries} formatValue={formatBRLCompact} />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pedidos por plataforma</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <Skeleton className="h-[220px]" />
            ) : (
              <DonutChart
                data={platformShare}
                centerValue="63"
                centerLabel="pedidos"
              />
            )}
          </CardContent>
        </Card>
      </div>

      {/* Últimos pedidos */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Últimos pedidos</CardTitle>
          <Link
            href="/pedidos"
            className="inline-flex items-center gap-1 text-sm font-medium text-cobalt-600 hover:underline"
          >
            Ver todos <ArrowRight className="h-4 w-4" />
          </Link>
        </CardHeader>
        <CardContent className="px-2 py-2 sm:px-4">
          {loading ? (
            <div className="space-y-2 p-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-14" />
              ))}
            </div>
          ) : (
            <OrdersTable orders={latest} variant="user" />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
