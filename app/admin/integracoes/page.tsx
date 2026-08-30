"use client";

import * as React from "react";
import { Copy, Check, Eye, EyeOff, KeyRound, Webhook } from "lucide-react";
import { PageHeader } from "@/components/panel/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { IntegrationCard } from "@/components/admin/integration-card";

const API_KEY = "srx_live_9f3c8a21d7b64e05af12c9e77b3a4de1";
const WEBHOOK = "https://api.seguidoresrapidosx.com.br/v1/webhooks/pedidos";

function CopyRow({
  icon: Icon,
  label,
  value,
  secret,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  secret?: boolean;
}) {
  const [copied, setCopied] = React.useState(false);
  const [reveal, setReveal] = React.useState(!secret);

  const copy = () => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const shown = reveal ? value : value.replace(/.(?=.{4})/g, "•");

  return (
    <div>
      <p className="mb-1.5 text-[13px] font-medium text-ink-600">{label}</p>
      <div className="flex items-center gap-2 rounded-xl border border-line bg-paper p-2 pl-3">
        <Icon className="h-4 w-4 shrink-0 text-ink-400" />
        <span className="flex-1 truncate font-mono text-xs text-ink-700">
          {shown}
        </span>
        {secret && (
          <button
            onClick={() => setReveal((v) => !v)}
            className="rounded-md p-1.5 text-ink-400 hover:text-ink-900"
            aria-label={reveal ? "Ocultar" : "Revelar"}
          >
            {reveal ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
        <Button size="sm" variant="secondary" onClick={copy}>
          {copied ? (
            <Check className="h-4 w-4 text-emerald-600" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </Button>
      </div>
    </div>
  );
}

export default function AdminIntegracoesPage() {
  return (
    <div>
      <PageHeader
        title="Integrações"
        description="Fornecedores de serviço, gateway de pagamento e acesso à API."
      />

      <h2 className="mb-3 text-sm font-semibold text-ink-900">
        Fornecedores de serviço
      </h2>
      <div className="grid gap-4 lg:grid-cols-2">
        <IntegrationCard
          name="Nexo Panel API"
          category="Fornecedor principal"
          monogram="NX"
          monogramClass="bg-cobalt-600"
          stats={[
            { label: "Serviços", value: "142" },
            { label: "Saldo", value: "US$ 512" },
            { label: "Latência", value: "240ms" },
          ]}
        />
        <IntegrationCard
          name="SocialBoost SMM"
          category="Fornecedor secundário"
          monogram="SB"
          monogramClass="bg-emerald-600"
          stats={[
            { label: "Serviços", value: "68" },
            { label: "Saldo", value: "US$ 187" },
            { label: "Latência", value: "410ms" },
          ]}
        />
      </div>

      <h2 className="mb-3 mt-8 text-sm font-semibold text-ink-900">
        Gateway de pagamento
      </h2>
      <div className="grid gap-4 lg:grid-cols-2">
        <IntegrationCard
          name="Gateway PIX"
          category="Recebimento · PIX automático"
          monogram="PIX"
          monogramClass="bg-navy-950 text-[10px]"
          canSync={false}
          stats={[
            { label: "Aprovação", value: "99,2%" },
            { label: "Recebido (mês)", value: "R$ 74k" },
            { label: "Taxa", value: "0,99%" },
          ]}
        />

        <Card>
          <CardHeader>
            <CardTitle>Acesso à API</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <CopyRow icon={KeyRound} label="Chave da API" value={API_KEY} secret />
            <CopyRow icon={Webhook} label="URL de webhook" value={WEBHOOK} />
            <p className="text-xs text-ink-400">
              Use estas credenciais para integrar o modo revenda ao seu próprio
              painel. Nunca compartilhe a chave publicamente.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
