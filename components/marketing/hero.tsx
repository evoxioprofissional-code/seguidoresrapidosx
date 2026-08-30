"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlatformChip } from "@/components/brand/platform";
import { LogoMark } from "@/components/brand/logo";
import { StatusBadge } from "@/components/panel/status-badge";
import { Highlight, Sparkle, Sticker } from "./deco";
import type { OrderStatus, Platform } from "@/lib/types";

const rows: { platform: Platform; name: string; status: OrderStatus }[] = [
  { platform: "instagram", name: "Seguidores BR — Premium", status: "processando" },
  { platform: "tiktok", name: "Visualizações TikTok", status: "concluido" },
  { platform: "youtube", name: "Inscritos YouTube", status: "processando" },
];

const kpis = [
  { l: "Saldo", w: "w-10", c: "bg-cobalt-600" },
  { l: "Ativos", w: "w-6", c: "bg-tangerine-500" },
  { l: "No mês", w: "w-12", c: "bg-grass-500" },
];

function DashboardFrame() {
  return (
    <div className="overflow-hidden rounded-[26px] border-2 border-ink-900 bg-surface shadow-soft">
      <div className="flex items-center justify-between border-b-2 border-ink-900/10 bg-paper/60 px-4 py-3">
        <div className="flex items-center gap-2">
          <LogoMark className="h-6 w-6" />
          <span className="text-[13px] font-bold text-ink-900">Visão geral</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-grass-500 px-2.5 py-1 text-[11px] font-bold text-white">
          <span className="h-1.5 w-1.5 rounded-full bg-white" /> Saldo em dia
        </span>
      </div>

      <div className="grid grid-cols-3 divide-x-2 divide-ink-900/5 border-b-2 border-ink-900/5">
        {kpis.map((k) => (
          <div key={k.l} className="px-4 py-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-400">
              {k.l}
            </p>
            <div className="mt-2.5 flex items-center gap-1">
              <span className={`h-2 ${k.w} rounded-full ${k.c}`} />
              <span className="h-2 w-2 rounded-full bg-ink-900/10" />
            </div>
          </div>
        ))}
      </div>

      <div className="px-4 py-3.5">
        <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-400">
          Pedidos recentes
        </p>
        <div className="space-y-2.5">
          {rows.map((r) => (
            <div key={r.name} className="flex items-center gap-3">
              <PlatformChip platform={r.platform} className="h-8 w-8 rounded-xl" />
              <span className="flex-1 truncate text-[13px] font-semibold text-ink-900">
                {r.name}
              </span>
              <StatusBadge status={r.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* formas decorativas */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-10 hidden h-96 w-96 rounded-full bg-sun-400/60 lg:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-1/3 top-40 hidden h-24 w-24 rounded-full bg-grass-500/20 lg:block"
      />

      <div className="relative mx-auto grid max-w-content items-center gap-14 px-5 pb-16 pt-12 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-24 lg:pt-16">
        {/* texto */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <Sticker rotate="-rotate-2" className="bg-sun-400">
              <Sparkle className="h-3.5 w-3.5" /> Crescimento de verdade, sem golpe
            </Sticker>
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.6rem,6vw,4.6rem)] font-extrabold leading-[0.98] tracking-tight text-ink-900">
            Suas redes{" "}
            <Highlight color="bg-tangerine-500">
              <span className="text-white">bombando</span>
            </Highlight>{" "}
            de verdade.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600">
            Seguidores, curtidas e views para Instagram, TikTok, YouTube e Kwai.
            Preço na cara, pagamento no PIX e cada pedido acompanhado ao vivo —
            sem golpe e sem pedir sua senha.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="rounded-full border-2 border-ink-900 bg-tangerine-500 text-base font-bold text-ink-900 shadow-lift hover:bg-tangerine-500"
            >
              <Link href="/cadastro">
                Criar conta grátis
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="rounded-full border-2 border-ink-900 bg-transparent text-base font-bold text-ink-900 hover:bg-ink-900 hover:text-white"
            >
              <a href="#precos">Ver catálogo</a>
            </Button>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <Sticker rotate="rotate-2" className="bg-surface">
              <Zap className="h-3.5 w-3.5 text-tangerine-500" /> PIX na hora
            </Sticker>
            <Sticker rotate="-rotate-1" className="bg-surface">
              <ShieldCheck className="h-3.5 w-3.5 text-grass-600" /> Reposição
              garantida
            </Sticker>
            <Sticker rotate="rotate-1" className="bg-surface">
              <Lock className="h-3.5 w-3.5 text-cobalt-600" /> Sem senha
            </Sticker>
          </div>
        </div>

        {/* visual */}
        <div className="relative lg:col-span-6">
          <div
            aria-hidden
            className="absolute -left-6 -top-6 hidden h-28 w-28 rounded-full bg-cobalt-500/15 lg:block"
          />
          <Sparkle className="absolute -left-2 top-1/3 hidden h-7 w-7 text-tangerine-500 lg:block" />

          <motion.div
            initial={{ opacity: 0, y: 20, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -1.5 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto max-w-[460px]"
          >
            <DashboardFrame />

            <Sticker
              rotate="rotate-6"
              className="absolute -right-3 -top-4 bg-grass-500 text-white"
            >
              <ShieldCheck className="h-3.5 w-3.5" /> Reposição
            </Sticker>
            <Sticker
              rotate="-rotate-6"
              className="absolute -bottom-4 left-6 bg-cobalt-600 text-white"
            >
              <Sparkle className="h-3.5 w-3.5" /> Acompanhe ao vivo
            </Sticker>
          </motion.div>

          <div className="mt-10 flex items-center justify-center gap-2.5 lg:mt-14">
            {(
              ["instagram", "tiktok", "youtube", "kwai", "facebook", "twitter"] as Platform[]
            ).map((p) => (
              <PlatformChip key={p} platform={p} className="h-8 w-8 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
