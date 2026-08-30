"use client";

import Link from "next/link";
import {
  DollarSign,
  ShoppingCart,
  Users,
  Percent,
  ArrowRight,
  AlertTriangle,
  Info,
  Flame,
} from "lucide-react";
import { PageHeader } from "@/components/panel/page-header";
import { KpiCard } from "@/components/panel/kpi-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { OrdersTable } from "@/components/panel/orders-table";
import { BarChart } from "@/components/charts/bar-chart";
import { DonutChart } from "@/components/charts/donut-chart";
import { useDemo } from "@/lib/store";
import { useLoading } from "@/lib/use-loading";
import {
  adminKpis,
  adminRevenueSeries,
  platformShare,
  adminAlerts,
} from "@/lib/mock";
import { formatBRL, formatBRLCompact, formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

const alertIcon = { info: Info, warning: AlertTriangle, danger: Flame };
const alertTone = {
  info: "bg-cobalt-50 text-cobalt-700",
  warning: "bg-amber-50 text-amber-700",
  danger: "bg-rose-50 text-rose-600",
};

export default function AdminDashboard() {
  const loading = useLoading();
  const orders = useDemo((s) => s.orders);
  const recent = orders.slice(0, 6);

  return (
    <div>
      <PageHeader
        title="Visão geral"
        description="Desempenho da plataforma nas últimas semanas."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-[152px]" />
          ))
        ) : (
          <>
            <KpiCard
              label="Faturamento no mês"
              value={formatBRL(adminKpis.revenueMonth)}
              delta={adminKpis.revenueDelta}
              icon={DollarSign}
              accent="cobalt"
              spark={[38, 42, 48, 52, 62, 74]}
            />
            <KpiCard
              label="Pedidos no mês"
              value={formatNumber(adminKpis.ordersMonth)}
              delta={adminKpis.ordersDelta}
              icon={ShoppingCart}
              accent="coral"
              spark={[2100, 2300, 2500, 2700, 2950, 3187]}
              sparkColor="var(--coral-500)"
            />
            <KpiCard
              label="Usuários ativos"
              value={formatNumber(adminKpis.activeUsers)}
              delta={adminKpis.usersDelta}
              icon={Users}
              accent="emerald"
              spark={[900, 1000, 1080, 1150, 1220, 1284]}
              sparkColor="var(--emerald-600)"
            />
            <KpiCard
              label="Margem bruta"
              value={`${adminKpis.grossMargin}%`}
              delta={adminKpis.marginDelta}
              icon={Percent}
              accent="navy"
            />
          </>
        )}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>Faturamento por mês</CardTitle>
              <p className="mt-0.5 text-sm text-ink-400">Em milhares de reais</p>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <Skeleton className="h-[220px]" />
            ) : (
              <BarChart
                data={adminRevenueSeries}
                formatValue={(v) => `R$ ${v.toLocaleString("pt-BR")} mil`}
              />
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
                centerValue="3.187"
                centerLabel="pedidos"
              />
            )}
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {/* Alertas */}
        <Card>
          <CardHeader>
            <CardTitle>Alertas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {adminAlerts.map((a) => {
              const Icon = alertIcon[a.tone];
              return (
                <div key={a.id} className="flex gap-3">
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                      alertTone[a.tone]
                    )}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-ink-900">
                      {a.title}
                    </p>
                    <p className="text-xs text-ink-400">{a.description}</p>
                    <p className="mt-0.5 text-[11px] text-ink-400">{a.time}</p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Pedidos recentes */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Pedidos recentes</CardTitle>
            <Link
              href="/admin/pedidos"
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
              <OrdersTable orders={recent} variant="admin" />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
