"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = React.useState("rafael@agenciaimpulso.com.br");
  const [password, setPassword] = React.useState("");
  const [show, setShow] = React.useState(false);
  const [errors, setErrors] = React.useState<{ email?: string; password?: string }>(
    {}
  );
  const [loading, setLoading] = React.useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Informe um e-mail válido.";
    if (password.length < 6) next.password = "Mínimo de 6 caracteres.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    setTimeout(() => router.push("/dashboard"), 700);
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-ink-900">
        Entrar na sua conta
      </h1>
      <p className="mt-2 text-sm text-ink-600">
        Bom te ver de novo. Acesse seu painel e continue crescendo.
      </p>

      <form onSubmit={submit} className="mt-8 space-y-4" noValidate>
        <Field label="E-mail" htmlFor="email" error={errors.email}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
          />
        </Field>

        <Field label="Senha" htmlFor="password" error={errors.password}>
          <div className="relative">
            <Input
              id="password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Sua senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={!!errors.password}
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-400 hover:text-ink-900"
              aria-label={show ? "Ocultar senha" : "Mostrar senha"}
            >
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </Field>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-ink-600">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-line text-cobalt-600 accent-cobalt-600"
            />
            Lembrar de mim
          </label>
          <Link
            href="#"
            className="text-sm font-medium text-cobalt-600 hover:underline"
          >
            Esqueci a senha
          </Link>
        </div>

        <Button type="submit" size="lg" className="w-full" loading={loading}>
          {loading ? "Entrando..." : "Entrar"}
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-ink-400">
        <span className="h-px flex-1 bg-line" />
        ou
        <span className="h-px flex-1 bg-line" />
      </div>

      <Button variant="secondary" size="lg" className="w-full" asChild>
        <Link href="/dashboard">Entrar com Google</Link>
      </Button>

      <p className="mt-8 text-center text-sm text-ink-600">
        Ainda não tem conta?{" "}
        <Link
          href="/cadastro"
          className="font-medium text-cobalt-600 hover:underline"
        >
          Criar conta grátis
        </Link>
      </p>
    </div>
  );
}
