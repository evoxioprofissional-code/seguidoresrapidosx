import {
  ShieldCheck,
  Gauge,
  LayoutDashboard,
  MessagesSquare,
  Boxes,
  BadgeCheck,
} from "lucide-react";
import { SectionHeading } from "./section-heading";

const features = [
  {
    icon: ShieldCheck,
    tile: "bg-grass-500 text-white",
    title: "Reposição garantida",
    desc: "Caiu? A gente repõe. Garantia estendida nos serviços selecionados, sem custo extra.",
  },
  {
    icon: Gauge,
    tile: "bg-cobalt-600 text-white",
    title: "Entrega gradual e segura",
    desc: "Velocidade natural que respeita os limites das plataformas e protege a saúde do seu perfil.",
  },
  {
    icon: LayoutDashboard,
    tile: "bg-tangerine-500 text-white",
    title: "Painel feito pra volume",
    desc: "Carteira, histórico e o status de cada pedido num só lugar — pensado pra quem pede todo dia.",
  },
  {
    icon: MessagesSquare,
    tile: "bg-sun-400 text-ink-900",
    title: "Suporte de gente",
    desc: "Gente de verdade no WhatsApp e no chat, de segunda a domingo. Nada de robô te enrolando.",
  },
  {
    icon: Boxes,
    tile: "bg-ink-900 text-white",
    title: "Modo revenda",
    desc: "Preço de atacado e API pra você revender com a sua própria marca e a sua margem.",
  },
  {
    icon: BadgeCheck,
    tile: "bg-coral-500 text-white",
    title: "Pagamento na hora",
    desc: "PIX aprovado em segundos. Sem cartão obrigatório, sem assinatura e sem taxa escondida.",
  },
];

export function Features() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <SectionHeading
          kicker="Por que a gente"
          title="A régua do mercado, sem os vícios dele"
          description="Transparência no preço, entrega que não coloca sua conta em risco e um painel que respeita o seu tempo."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-[26px] border-2 border-ink-900/10 bg-surface p-7 transition-all hover:-translate-y-1 hover:border-ink-900/20 hover:shadow-soft"
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${f.tile}`}
              >
                <f.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-ink-900">{f.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-600">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
