import { Star } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Sparkle } from "./deco";

const featured = {
  quote:
    "Migrei de outro painel e a diferença é gritante. Interface limpa, PIX na hora e, quando teve queda, a reposição foi automática. Hoje eu rodo pedido todo dia sem dor de cabeça.",
  name: "Lucas Ferreira",
  role: "Revendedor",
  initials: "LF",
  tone: "bg-cobalt-600",
};

const others = [
  {
    quote:
      "Uso pra impulsionar os reels dos clientes da agência. Ver o progresso do pedido ao vivo mudou meu jogo — nunca fico no escuro.",
    name: "Rafael Andrade",
    role: "Agência Impulso",
    initials: "RA",
    tone: "bg-grass-500",
  },
  {
    quote:
      "Comecei do zero no TikTok e as views destravaram meu alcance. Suporte respondeu no domingo à noite, coisa que eu não esperava.",
    name: "Marina Costa",
    role: "Criadora de conteúdo",
    initials: "MC",
    tone: "bg-tangerine-500",
  },
];

function Avatar({ initials, tone }: { initials: string; tone: string }) {
  return (
    <span
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink-900 text-sm font-bold text-white ${tone}`}
    >
      {initials}
    </span>
  );
}

export function Testimonials() {
  return (
    <section className="border-y-2 border-ink-900/10 bg-grass-50 py-20 lg:py-28">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            kickerColor="text-grass-600"
            kicker="Quem usa, recomenda"
            title="Confiança que se mede em resultado"
          />
          <div className="flex items-center gap-2 rounded-full border-2 border-ink-900 bg-surface px-3.5 py-2 shadow-lift">
            <div className="flex gap-0.5 text-sun-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span className="text-sm font-bold text-ink-900">
              Nota máxima dos clientes
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <figure className="relative flex flex-col justify-between rounded-[28px] border-2 border-ink-900 bg-surface p-8 shadow-lift lg:col-span-7 lg:p-10">
            <Sparkle className="absolute right-8 top-8 h-7 w-7 text-sun-400" />
            <blockquote className="font-display text-2xl font-bold leading-snug text-ink-900 lg:text-[30px]">
              “{featured.quote}”
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-3">
              <Avatar initials={featured.initials} tone={featured.tone} />
              <div>
                <p className="text-sm font-bold text-ink-900">{featured.name}</p>
                <p className="text-[13px] text-ink-400">{featured.role}</p>
              </div>
            </figcaption>
          </figure>

          <div className="grid gap-5 lg:col-span-5">
            {others.map((t) => (
              <figure
                key={t.name}
                className="flex flex-col justify-between gap-5 rounded-[28px] border-2 border-ink-900/10 bg-surface p-7"
              >
                <blockquote className="text-[15px] font-medium leading-relaxed text-ink-700">
                  “{t.quote}”
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <Avatar initials={t.initials} tone={t.tone} />
                  <div>
                    <p className="text-sm font-bold text-ink-900">{t.name}</p>
                    <p className="text-[13px] text-ink-400">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
