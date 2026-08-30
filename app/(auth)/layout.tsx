import Link from "next/link";
import { ShieldCheck, Star, Zap } from "lucide-react";
import { LogoMark } from "@/components/brand/logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Visual */}
      <aside className="relative hidden overflow-hidden bg-navy-950 p-10 text-white lg:flex lg:flex-col">
        <div className="grid-dots absolute inset-0 opacity-60" aria-hidden />
        <Link href="/" className="relative flex items-center gap-2.5">
          <LogoMark className="h-9 w-9" />
          <span className="font-display text-lg font-bold">
            Seguidores<span className="text-cobalt-500">Rapidos</span>
            <span className="text-coral-500">X</span>
          </span>
        </Link>

        <div className="relative my-auto max-w-md">
          <h2 className="font-display text-4xl font-bold leading-tight">
            O painel que os que crescem de verdade usam todo dia.
          </h2>
          <p className="mt-4 text-white/60">
            Seguidores, curtidas e visualizações com preço transparente,
            reposição garantida e acompanhamento em tempo real.
          </p>

          <ul className="mt-8 space-y-3.5 text-sm">
            {[
              { icon: Zap, t: "Pedidos começam em menos de 30 segundos" },
              { icon: ShieldCheck, t: "Reposição garantida por até 60 dias" },
              { icon: Star, t: "Nota 4,9/5 com mais de 38 mil clientes" },
            ].map((f, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                  <f.icon className="h-4 w-4 text-cobalt-500" />
                </span>
                <span className="text-white/80">{f.t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="flex gap-0.5 text-amber-600">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <p className="mt-3 text-sm text-white/80">
            “Migrei de outro painel e a diferença é gritante. Interface limpa,
            PIX na hora e suporte que responde. Recomendo demais.”
          </p>
          <p className="mt-3 text-xs text-white/50">
            Lucas Ferreira · Revendedor
          </p>
        </div>
      </aside>

      {/* Form */}
      <main className="flex flex-col px-6 py-8 sm:px-10">
        <Link
          href="/"
          className="flex items-center gap-2.5 lg:hidden"
          aria-label="SeguidoresRapidosX"
        >
          <LogoMark className="h-9 w-9" />
          <span className="font-display text-lg font-bold text-ink-900">
            Seguidores<span className="text-cobalt-600">Rapidos</span>
            <span className="text-coral-500">X</span>
          </span>
        </Link>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
