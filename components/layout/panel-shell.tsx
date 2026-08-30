"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  ChevronsUpDown,
  LogOut,
  Menu,
  Plus,
  Search,
  Settings,
  X,
  type LucideIcon,
} from "lucide-react";
import { Logo, LogoMark } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
  DropdownTrigger,
} from "@/components/ui/dropdown";
import { useDemo } from "@/lib/store";
import { formatBRL } from "@/lib/format";
import { currentUser } from "@/lib/mock";
import { cn } from "@/lib/utils";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export interface NavGroup {
  title?: string;
  items: NavItem[];
}

export function PanelShell({
  groups,
  area,
  footerLink,
  children,
}: {
  groups: NavGroup[];
  area: "usuario" | "admin";
  footerLink: { href: string; label: string; icon: LucideIcon };
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const balance = useDemo((s) => s.balance);

  const isActive = (href: string) =>
    pathname === href || (href !== "/dashboard" && href !== "/admin" && pathname.startsWith(href));

  const currentLabel =
    groups
      .flatMap((g) => g.items)
      .find((i) => isActive(i.href))?.label ?? "";

  const FooterIcon = footerLink.icon;

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between px-5">
        <Link href={area === "admin" ? "/admin" : "/dashboard"}>
          <Logo />
        </Link>
        <button
          className="rounded-lg p-1.5 text-ink-400 hover:bg-ink-900/[0.05] lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-label="Fechar menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {area === "admin" && (
        <div className="mx-3 mb-2 rounded-lg bg-navy-950 px-3 py-2 text-xs font-medium text-white">
          Área administrativa
        </div>
      )}

      <nav className="scroll-slim flex-1 overflow-y-auto px-3 py-2">
        {groups.map((g, gi) => (
          <div key={gi} className="mb-4">
            {g.title && (
              <p className="px-3 pb-1.5 pt-2 text-[11px] font-semibold uppercase tracking-wider text-ink-400">
                {g.title}
              </p>
            )}
            <ul className="space-y-0.5">
              {g.items.map((item) => {
                const active = isActive(item.href);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        active
                          ? "bg-cobalt-50 text-cobalt-700"
                          : "text-ink-600 hover:bg-ink-900/[0.04] hover:text-ink-900"
                      )}
                    >
                      <Icon
                        className={cn(
                          "h-[18px] w-[18px]",
                          active ? "text-cobalt-600" : "text-ink-400"
                        )}
                      />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-line p-3">
        <Link
          href={footerLink.href}
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-ink-600 transition-colors hover:bg-ink-900/[0.04] hover:text-ink-900"
        >
          <FooterIcon className="h-[18px] w-[18px] text-ink-400" />
          {footerLink.label}
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-paper">
      {/* Sidebar desktop */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-line bg-surface lg:block">
        {sidebar}
      </aside>

      {/* Drawer mobile */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-navy-950/40 backdrop-blur-[2px] lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-72 border-r border-line bg-surface lg:hidden">
            {sidebar}
          </aside>
        </>
      )}

      {/* Conteúdo */}
      <div className="lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-paper/85 px-4 backdrop-blur-md lg:px-8">
          <button
            className="rounded-lg p-2 text-ink-600 hover:bg-ink-900/[0.05] lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="lg:hidden">
            <LogoMark className="h-8 w-8" />
          </div>

          <h1 className="hidden font-display text-lg font-semibold text-ink-900 lg:block">
            {currentLabel}
          </h1>

          <div className="relative ml-auto hidden max-w-xs flex-1 md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <input
              placeholder="Buscar pedido, serviço..."
              className="h-9 w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-cobalt-600 focus-visible:outline-none"
            />
          </div>

          <div className="ml-auto flex items-center gap-2 md:ml-0">
            {area === "usuario" && (
              <Link
                href="/carteira"
                className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 text-sm shadow-xs transition-colors hover:border-ink-400/40"
              >
                <span className="text-ink-400">Saldo</span>
                <span className="font-semibold tabular text-ink-900">
                  {formatBRL(balance)}
                </span>
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-cobalt-600 text-white">
                  <Plus className="h-3.5 w-3.5" />
                </span>
              </Link>
            )}

            <button
              className="relative rounded-lg border border-line bg-surface p-2 text-ink-600 shadow-xs transition-colors hover:border-ink-400/40"
              aria-label="Notificações"
            >
              <Bell className="h-[18px] w-[18px]" />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-coral-500" />
            </button>

            <Dropdown>
              <DropdownTrigger asChild>
                <button className="flex items-center gap-2 rounded-lg p-1 pr-2 transition-colors hover:bg-ink-900/[0.04]">
                  <span
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold text-white",
                      area === "admin" ? "bg-navy-950" : "bg-cobalt-600"
                    )}
                  >
                    {area === "admin" ? "DA" : "RA"}
                  </span>
                  <ChevronsUpDown className="hidden h-4 w-4 text-ink-400 sm:block" />
                </button>
              </DropdownTrigger>
              <DropdownContent>
                <DropdownLabel>
                  {area === "admin" ? "Diego Almeida" : currentUser.name}
                  <span className="block font-normal text-ink-400">
                    {area === "admin"
                      ? "diego.adm@seguidoresrapidosx.com.br"
                      : currentUser.email}
                  </span>
                </DropdownLabel>
                <DropdownSeparator />
                <DropdownItem asChild>
                  <Link href="/carteira">
                    <Settings className="h-4 w-4" /> Configurações
                  </Link>
                </DropdownItem>
                <DropdownItem asChild>
                  <Link href={footerLink.href}>
                    <FooterIcon className="h-4 w-4" /> {footerLink.label}
                  </Link>
                </DropdownItem>
                <DropdownSeparator />
                <DropdownItem danger asChild>
                  <Link href="/">
                    <LogOut className="h-4 w-4" /> Sair
                  </Link>
                </DropdownItem>
              </DropdownContent>
            </Dropdown>
          </div>
        </header>

        <main className="mx-auto max-w-content px-4 py-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
