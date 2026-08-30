"use client";

import * as React from "react";
import { Plus } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "É seguro pra minha conta?",
    a: "É. Trabalhamos com entrega gradual e nunca pedimos a sua senha — só o link público do perfil ou da publicação. Isso mantém sua conta dentro dos limites das plataformas.",
  },
  {
    q: "Em quanto tempo o pedido começa?",
    a: "A maioria dos serviços inicia em segundos após a confirmação. Serviços premium com entrega gradual podem levar alguns minutos para o primeiro lote.",
  },
  {
    q: "Vocês pedem minha senha?",
    a: "Nunca. Em nenhum momento pedimos senha, código de verificação ou acesso à conta. Se alguém pedir isso se passando pela gente, é golpe.",
  },
  {
    q: "Como funciona a reposição?",
    a: "Nos serviços marcados com reposição, se houver queda dentro do período de garantia, você solicita o refill pelo painel e a gente repõe sem custo adicional.",
  },
  {
    q: "Quais as formas de pagamento?",
    a: "O pagamento é via PIX e cai na hora. Você adiciona saldo à carteira e usa esse saldo para quantos pedidos quiser, sem mensalidade.",
  },
  {
    q: "Posso revender os serviços?",
    a: "Pode. Temos preço de atacado e API pra você integrar ao seu próprio painel e revender com a sua marca e a sua margem. Fale com o suporte pra liberar o modo revenda.",
  },
];

export function Faq() {
  const [open, setOpen] = React.useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <SectionHeading
          align="center"
          kickerColor="text-cobalt-600"
          kicker="Perguntas frequentes"
          title="O que todo mundo quer saber antes de começar"
        />

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className={cn(
                  "rounded-2xl border-2 bg-surface transition-colors",
                  isOpen ? "border-ink-900" : "border-ink-900/10"
                )}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-[15px] font-bold text-ink-900">
                    {f.q}
                  </span>
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-ink-900 transition-transform",
                      isOpen
                        ? "rotate-45 bg-tangerine-500 text-ink-900"
                        : "bg-surface text-ink-900"
                    )}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300",
                    isOpen
                      ? "grid-rows-[1fr] px-5 pb-5 opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="text-[15px] leading-relaxed text-ink-600">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
