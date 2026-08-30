import { Wallet, LayoutGrid, Link2, LineChart } from "lucide-react";
import { SectionHeading } from "./section-heading";

const steps = [
  {
    icon: Wallet,
    ring: "bg-tangerine-500 text-ink-900",
    title: "Adicione saldo",
    desc: "Crie a conta e deposite via PIX. O saldo cai na hora, sem mensalidade.",
  },
  {
    icon: LayoutGrid,
    ring: "bg-cobalt-600 text-white",
    title: "Escolha o serviço",
    desc: "Navegue por plataforma e categoria. O preço por milhar fica sempre à vista.",
  },
  {
    icon: Link2,
    ring: "bg-grass-500 text-white",
    title: "Cole o link",
    desc: "Informe o perfil ou a publicação e a quantidade. O valor sai na hora.",
  },
  {
    icon: LineChart,
    ring: "bg-sun-400 text-ink-900",
    title: "Acompanhe ao vivo",
    desc: "Veja o progresso em tempo real: contagem inicial, restante e status.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="scroll-mt-20 border-y-2 border-ink-900/10 bg-surface py-20 lg:py-28"
    >
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <SectionHeading
          align="center"
          kickerColor="text-cobalt-600"
          kicker="Como funciona"
          title="Do PIX ao resultado, sem complicação"
          description="Sem contrato, sem espera e sem enrolação. Você tem controle total de cada pedido, do início à entrega."
        />

        <div className="relative mt-16">
          {/* linha pontilhada conectando (desktop) */}
          <div
            aria-hidden
            className="absolute left-0 right-0 top-9 hidden border-t-2 border-dashed border-ink-900/15 lg:block"
          />
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((s) => (
              <div key={s.title} className="relative text-center lg:text-left">
                <div className="relative mx-auto lg:mx-0">
                  <span
                    className={`relative z-10 flex h-[72px] w-[72px] items-center justify-center rounded-full border-2 border-ink-900 shadow-lift ${s.ring}`}
                  >
                    <s.icon className="h-7 w-7" />
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold text-ink-900">
                  {s.title}
                </h3>
                <p className="mx-auto mt-2 max-w-[15rem] text-[15px] leading-relaxed text-ink-600 lg:mx-0">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
