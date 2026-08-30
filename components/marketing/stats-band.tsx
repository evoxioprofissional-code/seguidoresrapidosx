import { Sparkle } from "./deco";

const stats = [
  { value: "2,1 mi", label: "pedidos entregues", color: "text-sun-400" },
  { value: "38 mil", label: "clientes ativos", color: "text-tangerine-500" },
  { value: "4,9/5", label: "nota média", color: "text-grass-500" },
  { value: "< 30s", label: "pra começar", color: "text-cobalt-500" },
];

export function StatsBand() {
  return (
    <section className="px-5 pb-4 pt-6 lg:px-8 lg:pb-8">
      <div className="relative mx-auto max-w-content overflow-hidden rounded-[32px] bg-ink-900 px-6 py-10 shadow-soft lg:px-12 lg:py-12">
        <Sparkle className="absolute right-8 top-6 h-8 w-8 text-sun-400/70" />
        <p className="text-center text-[13px] font-bold uppercase tracking-[0.18em] text-white/50">
          Confiança de quem já cresceu com a gente
        </p>
        <div className="mt-8 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p
                className={`font-display text-4xl font-extrabold tabular lg:text-5xl ${s.color}`}
              >
                {s.value}
              </p>
              <p className="mt-1.5 text-sm font-medium text-white/60">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
