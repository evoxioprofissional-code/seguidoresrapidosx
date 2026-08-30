"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "#servicos", label: "Serviços" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#precos", label: "Catálogo" },
  { href: "#faq", label: "Dúvidas" },
];

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-all",
        scrolled
          ? "border-b-2 border-ink-900/10 bg-paper/90 backdrop-blur-md"
          : "border-b-2 border-transparent"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-content items-center justify-between px-5 lg:px-8">
        <Link href="/" aria-label="SeguidoresRapidosX — início">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-[15px] font-semibold text-ink-600 transition-colors hover:bg-ink-900/[0.05] hover:text-ink-900"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="rounded-full text-[15px] font-semibold"
          >
            <Link href="/login">Entrar</Link>
          </Button>
          <Button
            asChild
            size="sm"
            className="rounded-full border-2 border-ink-900 bg-tangerine-500 text-[15px] font-bold text-ink-900 shadow-lift hover:bg-tangerine-500"
          >
            <Link href="/cadastro">Criar conta</Link>
          </Button>
        </div>

        <button
          className="rounded-full p-2 text-ink-900 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t-2 border-ink-900/10 bg-paper px-5 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-2 py-3 text-base font-semibold text-ink-900"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Button
              asChild
              variant="secondary"
              size="md"
              className="rounded-full border-2 border-ink-900"
            >
              <Link href="/login">Entrar</Link>
            </Button>
            <Button
              asChild
              size="md"
              className="rounded-full border-2 border-ink-900 bg-tangerine-500 text-ink-900 shadow-lift hover:bg-tangerine-500"
            >
              <Link href="/cadastro">Criar conta</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
