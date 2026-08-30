"use client";

import {
  LayoutDashboard,
  Tags,
  ListOrdered,
  Users,
  Plug,
  ArrowLeft,
} from "lucide-react";
import { PanelShell, type NavGroup } from "@/components/layout/panel-shell";

const groups: NavGroup[] = [
  {
    items: [
      { href: "/admin", label: "Visão geral", icon: LayoutDashboard },
      { href: "/admin/servicos", label: "Serviços e preços", icon: Tags },
      { href: "/admin/pedidos", label: "Pedidos", icon: ListOrdered },
      { href: "/admin/usuarios", label: "Usuários", icon: Users },
      { href: "/admin/integracoes", label: "Integrações", icon: Plug },
    ],
  },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PanelShell
      area="admin"
      groups={groups}
      footerLink={{
        href: "/dashboard",
        label: "Voltar ao painel",
        icon: ArrowLeft,
      }}
    >
      {children}
    </PanelShell>
  );
}
