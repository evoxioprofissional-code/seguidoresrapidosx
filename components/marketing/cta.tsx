import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sparkle } from "./deco";

export function CtaBand() {
  return (
    <section className="px-5 py-12 lg:px-8 lg:py-16">
      <div className="relative mx-auto max-w-content overflow-hidden rounded-[36px] border-2 border-ink-900 bg-tangerine-500 px-6 py-14 shadow-soft lg:px-16 lg:py-20">
        <Sparkle className="absolute left-8 top-8 h-9 w-9 text-ink-900/20" />
        <Sparkle className="absolute bottom-10 right-12 h-12 w-12 text-ink-900/15" />
        <div
          aria-hidden
          className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sun-400/50"
        />

        <div className="relative mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-[1.02] tracking-tight text-ink-900">
            Bora fazer suas redes crescerem?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[17px] font-medium leading-relaxed text-ink-900/70">
            Conta criada num instante, saldo no PIX e o primeiro pedido ainda
            hoje. Sem contrato, sem fidelidade, sem pegadinha.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="rounded-full border-2 border-ink-900 bg-ink-900 text-base font-bold text-white shadow-lift hover:bg-ink-900"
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
              className="rounded-full border-2 border-ink-900 bg-surface text-base font-bold text-ink-900 hover:bg-surface"
            >
              <a href="#faq">Ainda tenho dúvidas</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
