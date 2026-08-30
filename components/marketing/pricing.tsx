"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, RefreshCw, Sparkles } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Sticker } from "./deco";
import { Button } from "@/components/ui/button";
import { PlatformChip } from "@/components/brand/platform";
import { services, PLATFORM_LABEL, CATEGORY_LABEL } from "@/lib/mock";
import type { Platform } from "@/lib/types";
import { cn } from "@/lib/utils";

const tabs: { id: Platform | "todos"; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "instagram", label: "Instagram" },
  { id: "tiktok", label: "TikTok" },
  { id: "youtube", label: "YouTube" },
  { id: "kwai", label: "Kwai" },
];

export function Pricing() {
  const [tab, setTab] = React.useState<Platform | "todos">("todos");

  const list = services
    .filter((s) => s.active)
    .filter((s) => (tab === "todos" ? true : s.platform === tab))
    .slice(0, 6);

  return (
    <section id="precos" className="scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            kickerColor="text-grass-600"
            kicker="Catálogo"
            title="Tudo o que a sua rede precisa"
            description="Serviços para todas as principais redes. Você escolhe, cola o link e a gente cuida do resto — com entrega acompanhada ao vivo."
          />
          <Button
            asChild
            variant="secondary"
            className="shrink-0 rounded-full border-2 border-ink-900 bg-transparent font-bold text-ink-900 hover:bg-ink-900 hover:text-white"
          >
            <Link href="/servicos">
              Catálogo completo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* tabs pílula */}
        <div
          role="tablist"
          aria-label="Filtrar por plataforma"
          className="mt-9 flex flex-wrap gap-2.5"
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors",
                tab === t.id
                  ? "border-ink-900 bg-ink-900 text-white"
                  : "border-ink-900/15 text-ink-600 hover:border-ink-900 hover:text-ink-900"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => (
            <article
              key={s.id}
              className={cn(
                "group relative flex flex-col rounded-[26px] border-2 p-6 transition-all hover:-translate-y-1",
                s.featured
                  ? "border-ink-900 bg-sun-50 shadow-lift"
                  : "border-ink-900/10 bg-surface hover:border-ink-900/20 hover:shadow-soft"
              )}
            >
              {s.featured && (
                <Sticker
                  rotate="rotate-3"
                  className="absolute -right-2 -top-3 bg-tangerine-500 text-ink-900"
                >
                  Mais vendido
                </Sticker>
              )}
              <div className="flex items-start gap-3">
                <PlatformChip platform={s.platform} />
                <div className="min-w-0 pt-0.5">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-ink-400">
                    {PLATFORM_LABEL[s.platform]} · {CATEGORY_LABEL[s.category]}
                  </p>
                  <h3 className="mt-1 text-[15px] font-bold leading-snug text-ink-900">
                    {s.name}
                  </h3>
                </div>
              </div>

              <p className="mt-4 line-clamp-2 min-h-[40px] text-sm leading-relaxed text-ink-600">
                {s.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {s.refill && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-grass-50 px-2.5 py-1 text-xs font-bold text-grass-600">
                    <RefreshCw className="h-3.5 w-3.5" /> Com reposição
                  </span>
                )}
                {s.quality === "premium" && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cobalt-50 px-2.5 py-1 text-xs font-bold text-cobalt-700">
                    <Sparkles className="h-3.5 w-3.5" /> Premium
                  </span>
                )}
              </div>

              <div className="mt-6 border-t-2 border-ink-900/10 pt-5">
                <Button
                  asChild
                  className={cn(
                    "w-full rounded-full border-2 border-ink-900 font-bold text-ink-900 shadow-lift hover:opacity-90",
                    s.featured ? "bg-tangerine-500" : "bg-sun-400"
                  )}
                >
                  <Link href="/cadastro">Comprar agora</Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
