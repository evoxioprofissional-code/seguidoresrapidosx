import Link from "next/link";
import { Instagram, Mail, MessageCircle } from "lucide-react";
import { LogoMark } from "@/components/brand/logo";

const columns = [
  {
    title: "Produto",
    links: [
      { label: "Catálogo", href: "/servicos" },
      { label: "Como funciona", href: "#como-funciona" },
      { label: "Modo revenda", href: "#" },
    ],
  },
  {
    title: "Plataformas",
    links: [
      { label: "Instagram", href: "/servicos" },
      { label: "TikTok", href: "/servicos" },
      { label: "YouTube", href: "/servicos" },
      { label: "Kwai", href: "/servicos" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Sobre nós", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Central de ajuda", href: "#" },
      { label: "Status do sistema", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink-900 text-white/70">
      <div className="mx-auto max-w-content px-5 pt-16 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5">
              <LogoMark className="h-8 w-8" />
              <span className="font-display text-[17px] font-bold text-white">
                Seguidores<span className="text-sun-400">Rapidos</span>
                <span className="text-tangerine-500">X</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed">
              Plataforma brasileira de crescimento para redes sociais. Preço
              transparente, entrega segura e suporte de verdade.
            </p>
            <div className="mt-5 flex gap-2.5">
              {[Instagram, MessageCircle, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                  aria-label="Rede social"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((c) => (
            <div key={c.title}>
              <h4 className="text-[13px] font-bold uppercase tracking-wide text-white/50">
                {c.title}
              </h4>
              <ul className="mt-4 space-y-3 text-sm">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* assinatura tipográfica */}
        <div className="overflow-hidden py-8">
          <p className="select-none font-display text-[clamp(2.75rem,13vw,10rem)] font-bold leading-none tracking-tight text-white/[0.06]">
            SeguidoresRapidosX
          </p>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} SeguidoresRapidosX · CNPJ
            00.000.000/0001-00
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="#" className="hover:text-white">
              Termos de uso
            </Link>
            <Link href="#" className="hover:text-white">
              Privacidade
            </Link>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Pagamento via PIX
            </span>
          </div>
        </div>

        <p className="pb-8 text-[11px] leading-relaxed text-white/40">
          Este site não é afiliado a Instagram, TikTok, YouTube, Kwai, Meta ou
          Google. Todas as marcas citadas pertencem aos seus respectivos donos.
          Protótipo de demonstração — dados ilustrativos.
        </p>
      </div>
    </footer>
  );
}
