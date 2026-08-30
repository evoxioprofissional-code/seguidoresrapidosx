import type { Transaction } from "@/lib/types";

const now = Date.now();
const hoursAgo = (h: number) => new Date(now - h * 3600_000).toISOString();
const daysAgo = (d: number) => new Date(now - d * 86_400_000).toISOString();

export const transactions: Transaction[] = [
  {
    id: "tx_9921",
    type: "deposito",
    description: "Recarga via PIX",
    amount: 200,
    createdAt: hoursAgo(2),
    method: "pix",
    status: "confirmado",
  },
  {
    id: "tx_9918",
    type: "compra",
    description: "Pedido #SRX-48213 — Seguidores Brasileiros",
    amount: -49.8,
    createdAt: hoursAgo(2),
    method: "sistema",
    status: "confirmado",
  },
  {
    id: "tx_9902",
    type: "compra",
    description: "Pedido #SRX-48198 — Visualizações TikTok",
    amount: -49.5,
    createdAt: hoursAgo(9),
    method: "sistema",
    status: "confirmado",
  },
  {
    id: "tx_9890",
    type: "estorno",
    description: "Estorno pedido #SRX-47820 — Seguidores Kwai",
    amount: 82.5,
    createdAt: daysAgo(4),
    method: "sistema",
    status: "confirmado",
  },
  {
    id: "tx_9877",
    type: "compra",
    description: "Pedido #SRX-47954 — Seguidores TikTok",
    amount: -59.7,
    createdAt: daysAgo(3),
    method: "sistema",
    status: "confirmado",
  },
  {
    id: "tx_9855",
    type: "deposito",
    description: "Recarga via PIX",
    amount: 150,
    createdAt: daysAgo(3),
    method: "pix",
    status: "confirmado",
  },
  {
    id: "tx_9840",
    type: "compra",
    description: "Pedido #SRX-48001 — Visualizações em Reels",
    amount: -22.0,
    createdAt: daysAgo(2),
    method: "sistema",
    status: "confirmado",
  },
  {
    id: "tx_9812",
    type: "deposito",
    description: "Recarga via PIX (aguardando compensação)",
    amount: 100,
    createdAt: hoursAgo(1),
    method: "pix",
    status: "pendente",
  },
];

/** Valores sugeridos na tela de recarga. */
export const topUpPresets = [30, 50, 100, 200, 500];
