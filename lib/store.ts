"use client";

import { create } from "zustand";
import type {
  Account,
  Order,
  OrderStatus,
  PricingMode,
  Service,
  Transaction,
} from "@/lib/types";
import {
  services as seedServices,
  orders as seedOrders,
  users as seedUsers,
  transactions as seedTransactions,
  currentUser as seedCurrentUser,
} from "@/lib/mock";
import { computePrice } from "@/lib/pricing";

interface DemoState {
  services: Service[];
  orders: Order[];
  users: Account[];
  transactions: Transaction[];
  balance: number;

  // catálogo / admin
  updateServicePricing: (
    id: string,
    patch: Partial<Pick<Service, "pricingMode" | "pricingValue" | "price" | "cost">>
  ) => void;
  toggleServiceActive: (id: string, active?: boolean) => void;
  setServicesActive: (ids: string[], active: boolean) => void;

  // pedidos
  createOrder: (input: {
    service: Service;
    link: string;
    quantity: number;
    charge: number;
  }) => Order;
  setOrderStatus: (id: string, status: OrderStatus) => void;
  requestRefill: (id: string) => void;
  cancelOrder: (id: string) => void;

  // carteira
  addFunds: (amount: number) => void;

  // usuários (admin)
  adjustUserBalance: (id: string, delta: number) => void;
  setUserRole: (id: string, role: Account["role"]) => void;
  toggleUserStatus: (id: string) => void;
}

let orderSeq = 48214;

export const useDemo = create<DemoState>((set, get) => ({
  services: seedServices.map((s) => ({ ...s })),
  orders: seedOrders.map((o) => ({ ...o })),
  users: seedUsers.map((u) => ({ ...u })),
  transactions: seedTransactions.map((t) => ({ ...t })),
  balance: seedCurrentUser.balance,

  updateServicePricing: (id, patch) =>
    set((state) => ({
      services: state.services.map((s) => {
        if (s.id !== id) return s;
        const next = { ...s, ...patch };
        const mode: PricingMode = patch.pricingMode ?? s.pricingMode;
        // Se veio um preço manual explícito, respeita; senão recalcula.
        if (patch.price !== undefined && mode === "fixed") {
          next.price = patch.price;
          next.pricingValue = patch.price;
        } else {
          next.price = computePrice(next.cost, mode, next.pricingValue);
        }
        return next;
      }),
    })),

  toggleServiceActive: (id, active) =>
    set((state) => ({
      services: state.services.map((s) =>
        s.id === id ? { ...s, active: active ?? !s.active } : s
      ),
    })),

  setServicesActive: (ids, active) =>
    set((state) => ({
      services: state.services.map((s) =>
        ids.includes(s.id) ? { ...s, active } : s
      ),
    })),

  createOrder: ({ service, link, quantity, charge }) => {
    const order: Order = {
      id: `#SRX-${orderSeq++}`,
      serviceId: service.id,
      serviceName: service.name,
      platform: service.platform,
      userId: seedCurrentUser.id,
      userName: seedCurrentUser.name,
      link,
      quantity,
      charge,
      startCount: 0,
      remains: quantity,
      status: "pendente",
      createdAt: new Date().toISOString(),
      refillEligible: service.refill,
    };
    const tx: Transaction = {
      id: `tx_${Math.floor(Math.random() * 90000 + 10000)}`,
      type: "compra",
      description: `Pedido ${order.id} — ${service.name}`,
      amount: -charge,
      createdAt: order.createdAt,
      method: "sistema",
      status: "confirmado",
    };
    set((state) => ({
      orders: [order, ...state.orders],
      transactions: [tx, ...state.transactions],
      balance: Math.round((state.balance - charge) * 100) / 100,
    }));
    return order;
  },

  setOrderStatus: (id, status) =>
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === id
          ? {
              ...o,
              status,
              remains: status === "concluido" ? 0 : o.remains,
            }
          : o
      ),
    })),

  requestRefill: (id) =>
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === id ? { ...o, status: "processando", remains: 0 } : o
      ),
    })),

  cancelOrder: (id) =>
    set((state) => {
      const order = state.orders.find((o) => o.id === id);
      const refund = order && order.status === "pendente" ? order.charge : 0;
      const txs = refund
        ? [
            {
              id: `tx_${Math.floor(Math.random() * 90000 + 10000)}`,
              type: "estorno" as const,
              description: `Estorno pedido ${id}`,
              amount: refund,
              createdAt: new Date().toISOString(),
              method: "sistema" as const,
              status: "confirmado" as const,
            },
            ...state.transactions,
          ]
        : state.transactions;
      return {
        orders: state.orders.map((o) =>
          o.id === id ? { ...o, status: "cancelado" } : o
        ),
        transactions: txs,
        balance: Math.round((state.balance + refund) * 100) / 100,
      };
    }),

  addFunds: (amount) =>
    set((state) => ({
      balance: Math.round((state.balance + amount) * 100) / 100,
      transactions: [
        {
          id: `tx_${Math.floor(Math.random() * 90000 + 10000)}`,
          type: "deposito",
          description: "Recarga via PIX",
          amount,
          createdAt: new Date().toISOString(),
          method: "pix",
          status: "confirmado",
        },
        ...state.transactions,
      ],
    })),

  adjustUserBalance: (id, delta) =>
    set((state) => ({
      users: state.users.map((u) =>
        u.id === id
          ? { ...u, balance: Math.round((u.balance + delta) * 100) / 100 }
          : u
      ),
    })),

  setUserRole: (id, role) =>
    set((state) => ({
      users: state.users.map((u) => (u.id === id ? { ...u, role } : u)),
    })),

  toggleUserStatus: (id) =>
    set((state) => ({
      users: state.users.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "ativo" ? "suspenso" : "ativo" }
          : u
      ),
    })),
}));
