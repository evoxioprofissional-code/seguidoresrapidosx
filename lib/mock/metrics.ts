/** Séries e KPIs para dashboards (usuário e admin). */

export interface Point {
  label: string;
  value: number;
}

// Últimos 14 dias — gasto do usuário (R$)
export const userSpendSeries: Point[] = [
  { label: "17/08", value: 42 },
  { label: "18/08", value: 88 },
  { label: "19/08", value: 31 },
  { label: "20/08", value: 120 },
  { label: "21/08", value: 76 },
  { label: "22/08", value: 54 },
  { label: "23/08", value: 143 },
  { label: "24/08", value: 39 },
  { label: "25/08", value: 98 },
  { label: "26/08", value: 165 },
  { label: "27/08", value: 72 },
  { label: "28/08", value: 110 },
  { label: "29/08", value: 88 },
  { label: "30/08", value: 121 },
];

// Faturamento mensal (admin) — R$ mil
export const adminRevenueSeries: Point[] = [
  { label: "Mar", value: 38.2 },
  { label: "Abr", value: 41.7 },
  { label: "Mai", value: 47.9 },
  { label: "Jun", value: 52.4 },
  { label: "Jul", value: 61.8 },
  { label: "Ago", value: 74.3 },
];

// Distribuição de pedidos por plataforma (admin)
export const platformShare: Point[] = [
  { label: "Instagram", value: 44 },
  { label: "TikTok", value: 29 },
  { label: "YouTube", value: 14 },
  { label: "Kwai", value: 8 },
  { label: "Outros", value: 5 },
];

export const userKpis = {
  balance: 348.7,
  activeOrders: 3,
  completedThisMonth: 41,
  spentThisMonth: 1247.3,
  spentDelta: 12.4, // % vs mês anterior
};

export const adminKpis = {
  revenueMonth: 74320.5,
  revenueDelta: 20.1,
  ordersMonth: 3187,
  ordersDelta: 14.6,
  activeUsers: 1284,
  usersDelta: 8.3,
  grossMargin: 41.8, // %
  marginDelta: 1.7,
};

export interface AdminAlert {
  id: string;
  tone: "info" | "warning" | "danger";
  title: string;
  description: string;
  time: string;
}

export const adminAlerts: AdminAlert[] = [
  {
    id: "al_1",
    tone: "warning",
    title: "3 serviços com margem abaixo de 25%",
    description: "Revise a precificação de Curtidas YouTube e outros 2 itens.",
    time: "há 20 min",
  },
  {
    id: "al_2",
    tone: "danger",
    title: "Fornecedor Nexo API com lentidão",
    description: "Latência média de 8,2s nas últimas 2 horas.",
    time: "há 1 h",
  },
  {
    id: "al_3",
    tone: "info",
    title: "Pico de pedidos no TikTok",
    description: "+38% de pedidos de visualizações nas últimas 24h.",
    time: "há 3 h",
  },
];
