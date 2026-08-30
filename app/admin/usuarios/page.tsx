"use client";

import * as React from "react";
import {
  Search,
  MoreHorizontal,
  Wallet,
  ShieldCheck,
  ShieldOff,
  UserCog,
  Ban,
  CheckCircle2,
} from "lucide-react";
import { PageHeader } from "@/components/panel/page-header";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownTrigger,
} from "@/components/ui/dropdown";
import { AdjustBalanceDialog } from "@/components/admin/adjust-balance-dialog";
import { useDemo } from "@/lib/store";
import { useLoading } from "@/lib/use-loading";
import { formatBRL, formatDate, formatNumber } from "@/lib/format";
import type { Account } from "@/lib/types";
import { cn } from "@/lib/utils";

const roleOptions = [
  { value: "todos", label: "Todos os papéis" },
  { value: "usuario", label: "Usuários" },
  { value: "admin", label: "Administradores" },
];

export default function AdminUsuariosPage() {
  const loading = useLoading();
  const users = useDemo((s) => s.users);
  const setUserRole = useDemo((s) => s.setUserRole);
  const toggleUserStatus = useDemo((s) => s.toggleUserStatus);

  const [q, setQ] = React.useState("");
  const [role, setRole] = React.useState("todos");
  const [selected, setSelected] = React.useState<Account | null>(null);
  const [open, setOpen] = React.useState(false);

  const list = users
    .filter((u) => (role === "todos" ? true : u.role === role))
    .filter((u) =>
      q.trim()
        ? (u.name + u.email).toLowerCase().includes(q.toLowerCase())
        : true
    );

  const openAdjust = (u: Account) => {
    setSelected(u);
    setOpen(true);
  };

  const totalBalance = users.reduce((a, b) => a + b.balance, 0);

  return (
    <div>
      <PageHeader
        title="Usuários"
        description="Gerencie contas, saldo e permissões dos usuários da plataforma."
      />

      <div className="mb-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {[
          { label: "Total de usuários", value: String(users.length) },
          {
            label: "Administradores",
            value: String(users.filter((u) => u.role === "admin").length),
          },
          {
            label: "Saldo em carteiras",
            value: formatBRL(totalBalance),
            accent: true,
          },
        ].map((s) => (
          <Card key={s.label} className="p-4">
            {loading ? (
              <Skeleton className="h-10" />
            ) : (
              <>
                <p className="text-xs text-ink-400">{s.label}</p>
                <p
                  className={cn(
                    "mt-1 font-display text-xl font-bold tabular",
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

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <Input
            placeholder="Buscar por nome ou e-mail..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select
          options={roleOptions}
          value={role}
          onValueChange={setRole}
          ariaLabel="Filtrar por papel"
          className="sm:w-52"
        />
      </div>

      <Card className="overflow-hidden">
        {loading ? (
          <div className="space-y-2 p-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-14" />
            ))}
          </div>
        ) : (
          <div className="scroll-slim overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-line bg-paper/50 text-left text-xs font-medium uppercase tracking-wide text-ink-400">
                  <th className="px-4 py-3 font-medium">Usuário</th>
                  <th className="px-4 py-3 font-medium">Papel</th>
                  <th className="px-4 py-3 font-medium">Saldo</th>
                  <th className="px-4 py-3 font-medium">Pedidos</th>
                  <th className="px-4 py-3 font-medium">Gasto total</th>
                  <th className="px-4 py-3 font-medium">Desde</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {list.map((u) => (
                  <tr
                    key={u.id}
                    className="border-b border-line transition-colors last:border-0 hover:bg-paper/50"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white",
                            u.role === "admin" ? "bg-navy-950" : "bg-cobalt-600"
                          )}
                        >
                          {u.name
                            .split(" ")
                            .map((n) => n[0])
                            .slice(0, 2)
                            .join("")}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-medium text-ink-900">
                            {u.name}
                          </p>
                          <p className="truncate text-xs text-ink-400">
                            {u.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {u.role === "admin" ? (
                        <Badge tone="navy">Admin</Badge>
                      ) : (
                        <Badge tone="neutral">Usuário</Badge>
                      )}
                    </td>
                    <td className="px-4 py-3 font-medium tabular text-ink-900">
                      {formatBRL(u.balance)}
                    </td>
                    <td className="px-4 py-3 tabular text-ink-600">
                      {formatNumber(u.ordersCount)}
                    </td>
                    <td className="px-4 py-3 tabular text-ink-600">
                      {formatBRL(u.totalSpent)}
                    </td>
                    <td className="px-4 py-3 text-ink-400">
                      {formatDate(u.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      {u.status === "ativo" ? (
                        <Badge tone="emerald">Ativo</Badge>
                      ) : (
                        <Badge tone="rose">Suspenso</Badge>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Dropdown>
                        <DropdownTrigger asChild>
                          <button
                            className="rounded-lg p-1.5 text-ink-400 transition-colors hover:bg-ink-900/[0.05] hover:text-ink-900"
                            aria-label={`Ações de ${u.name}`}
                          >
                            <MoreHorizontal className="h-[18px] w-[18px]" />
                          </button>
                        </DropdownTrigger>
                        <DropdownContent>
                          <DropdownItem onSelect={() => openAdjust(u)}>
                            <Wallet className="h-4 w-4" /> Ajustar saldo
                          </DropdownItem>
                          {u.role === "usuario" ? (
                            <DropdownItem
                              onSelect={() => setUserRole(u.id, "admin")}
                            >
                              <ShieldCheck className="h-4 w-4" /> Tornar admin
                            </DropdownItem>
                          ) : (
                            <DropdownItem
                              onSelect={() => setUserRole(u.id, "usuario")}
                            >
                              <ShieldOff className="h-4 w-4" /> Remover admin
                            </DropdownItem>
                          )}
                          <DropdownSeparator />
                          {u.status === "ativo" ? (
                            <DropdownItem
                              danger
                              onSelect={() => toggleUserStatus(u.id)}
                            >
                              <Ban className="h-4 w-4" /> Suspender conta
                            </DropdownItem>
                          ) : (
                            <DropdownItem onSelect={() => toggleUserStatus(u.id)}>
                              <CheckCircle2 className="h-4 w-4" /> Reativar conta
                            </DropdownItem>
                          )}
                        </DropdownContent>
                      </Dropdown>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <AdjustBalanceDialog user={selected} open={open} onOpenChange={setOpen} />
    </div>
  );
}
