"use client";

import {
  LayoutDashboard,
  ShoppingBag,
  ListOrdered,
  Wallet,
  ShieldCheck,
} from "lucide-react";
import { PanelShell, type NavGroup } from "@/components/layout/panel-shell";

const groups: NavGroup[] = [
  {
    items: [
      { href: "/dashboard", label: "Visão geral", icon: LayoutDashboard },
      { href: "/servicos", label: "Serviços", icon: ShoppingBag },
      { href: "/pedidos", label: "Meus pedidos", icon: ListOrdered },
      { href: "/carteira", label: "Carteira", icon: Wallet },
    ],
  },
];

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PanelShell
      area="usuario"
      groups={groups}
      footerLink={{
        href: "/admin",
        label: "Painel administrativo",
        icon: ShieldCheck,
      }}
    >
      {children}
    </PanelShell>
  );
}
