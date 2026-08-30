"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function CadastroPage() {
  const router = useRouter();
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    whatsapp: "",
    password: "",
  });
  const [accept, setAccept] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [loading, setLoading] = React.useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const strength = Math.min(
    4,
    (form.password.length >= 6 ? 1 : 0) +
      (/[A-Z]/.test(form.password) ? 1 : 0) +
      (/[0-9]/.test(form.password) ? 1 : 0) +
      (/[^A-Za-z0-9]/.test(form.password) ? 1 : 0)
  );
  const strengthLabel = ["Muito fraca", "Fraca", "Ok", "Boa", "Forte"][strength];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 3) next.name = "Informe seu nome completo.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Informe um e-mail válido.";
    if (form.whatsapp.replace(/\D/g, "").length < 10)
      next.whatsapp = "Informe um WhatsApp válido com DDD.";
    if (form.password.length < 6) next.password = "Mínimo de 6 caracteres.";
    if (!accept) next.accept = "É preciso aceitar os termos.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    setTimeout(() => router.push("/dashboard"), 800);
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-ink-900">
        Criar sua conta
      </h1>
      <p className="mt-2 text-sm text-ink-600">
        Leva menos de 1 minuto. Sem cartão, sem mensalidade.
      </p>

      <form onSubmit={submit} className="mt-8 space-y-4" noValidate>
        <Field label="Nome completo" htmlFor="name" error={errors.name}>
          <Input
            id="name"
            placeholder="Como devemos te chamar"
            value={form.name}
            onChange={set("name")}
            aria-invalid={!!errors.name}
          />
        </Field>

        <Field label="E-mail" htmlFor="email" error={errors.email}>
          <Input
            id="email"
            type="email"
            placeholder="voce@email.com"
            value={form.email}
            onChange={set("email")}
            aria-invalid={!!errors.email}
          />
        </Field>

        <Field label="WhatsApp" htmlFor="whatsapp" error={errors.whatsapp}>
          <Input
            id="whatsapp"
            placeholder="(11) 90000-0000"
            value={form.whatsapp}
            onChange={set("whatsapp")}
            aria-invalid={!!errors.whatsapp}
          />
        </Field>

        <Field
          label="Senha"
          htmlFor="password"
          error={errors.password}
          hint={
            form.password
              ? undefined
              : "Use letras, números e símbolos para uma senha forte."
          }
        >
          <Input
            id="password"
            type="password"
            placeholder="Crie uma senha"
            value={form.password}
            onChange={set("password")}
            aria-invalid={!!errors.password}
          />
          {form.password && (
            <div className="mt-2 flex items-center gap-2">
              <div className="flex flex-1 gap-1">
                {Array.from({ length: 4 }).map((_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-1 flex-1 rounded-full",
                      i < strength
                        ? strength <= 1
                          ? "bg-rose-500"
                          : strength === 2
                            ? "bg-amber-600"
                            : "bg-emerald-500"
                        : "bg-line"
                    )}
                  />
                ))}
              </div>
              <span className="text-xs text-ink-400">{strengthLabel}</span>
            </div>
          )}
        </Field>

        <div>
          <label className="flex items-start gap-2.5 text-sm text-ink-600">
            <button
              type="button"
              onClick={() => setAccept((v) => !v)}
              className={cn(
                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] border transition-colors",
                accept
                  ? "border-cobalt-600 bg-cobalt-600 text-white"
                  : "border-line bg-surface"
              )}
              aria-pressed={accept}
              aria-label="Aceitar termos"
            >
              {accept && <Check className="h-3.5 w-3.5" />}
            </button>
            <span>
              Li e concordo com os{" "}
              <Link href="#" className="font-medium text-cobalt-600 hover:underline">
                Termos de uso
              </Link>{" "}
              e a{" "}
              <Link href="#" className="font-medium text-cobalt-600 hover:underline">
                Política de privacidade
              </Link>
              .
            </span>
          </label>
          {errors.accept && (
            <p className="mt-1.5 text-xs text-rose-600">{errors.accept}</p>
          )}
        </div>

        <Button type="submit" size="lg" className="w-full" loading={loading}>
          {loading ? "Criando conta..." : "Criar conta grátis"}
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-ink-600">
        Já tem uma conta?{" "}
        <Link href="/login" className="font-medium text-cobalt-600 hover:underline">
          Entrar
        </Link>
      </p>
    </div>
  );
}
