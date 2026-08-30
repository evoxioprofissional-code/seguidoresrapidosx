# SeguidoresRapidosX — Protótipo de Frontend

Protótipo visual **navegável** de um painel de revenda de serviços para redes
sociais (seguidores, curtidas, visualizações, etc.). É **somente frontend**:
todos os dados são _mock_ em memória (sem Supabase, sem gateway, sem fornecedor
real). A arquitetura já está organizada para plugar um backend depois.

## Como rodar

```bash
npm install
npm run dev
```

Acesse **http://localhost:3000** (nesta máquina a demo subiu em `:3100`).

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** com design system próprio (tokens em `tailwind.config.ts` + `app/globals.css`)
- **Framer Motion** (microinterações comedidas) · **lucide-react** (ícones)
- **Radix UI** re-estilizado (dialog, select, dropdown, tabs, switch, tooltip)
- **Zustand** para o estado da demo (pedidos, saldo, preços) — backend plugável
- Gráficos em **SVG** feitos à mão (sem dependência pesada)

## Identidade

- **Cores:** base "papel" clara, tinta quase-preta, primária **cobalto `#1F5AFF`**,
  esmeralda para crescimento/sucesso, coral para destaques pontuais.
- **Tipografia:** **Bricolage Grotesque** (títulos), **Geist Sans** (UI),
  **Geist Mono** (IDs e valores).

## Rotas

### Público

| Rota | O que tem |
|------|-----------|
| `/` | Landing: hero, prova social, diferenciais, como funciona, catálogo com preços, depoimentos, FAQ, CTA, rodapé completo |

### Autenticação (apenas visual)

| Rota | O que tem |
|------|-----------|
| `/login` | Layout split, validação visual dos campos. "Entrar" leva ao painel |
| `/cadastro` | Layout split, medidor de força de senha, aceite de termos |

### Painel do usuário

| Rota | O que tem |
|------|-----------|
| `/dashboard` | Saldo, KPIs com sparkline, gráfico de gastos, donut por plataforma, últimos pedidos |
| `/servicos` | Catálogo com busca + filtros; botão **Comprar** abre o fluxo com **cálculo de preço ao vivo** |
| `/pedidos` | Tabela com filtros por status, busca, detalhe do pedido, ações **refill/cancelar** |
| `/carteira` | Saldo, extrato, **adicionar saldo via PIX** (QR e código copia-e-cola mock) |

### Painel administrativo

| Rota | O que tem |
|------|-----------|
| `/admin` | Faturamento, pedidos, usuários, margem, gráficos e alertas |
| `/admin/servicos` | ⭐ **Editor de preços**: custo → preço → margem **ao vivo**, modos (preço fixo / markup % / multiplicador), edição inline, ações em lote, ativar/desativar |
| `/admin/pedidos` | Todos os pedidos, filtros e atualização de status |
| `/admin/usuarios` | Lista de usuários, saldo, papel e ajuste de saldo |
| `/admin/integracoes` | Fornecedores e gateway (status, testar conexão, sincronizar) + chaves de API |

## Como navegar na demo

1. Comece pela **landing** (`/`). Clique em **Entrar** ou **Criar conta** →
   cai no **`/dashboard`**.
2. No dashboard, use a **sidebar** para percorrer Serviços, Pedidos e Carteira.
3. Em **Serviços**, clique em **Comprar** e veja o **preço calculando ao vivo**;
   confirme para o pedido aparecer em **Pedidos** e a transação em **Carteira**.
4. No rodapé da sidebar, clique em **Painel administrativo** para entrar no
   **`/admin`**. Volte pelo link **Voltar ao painel**.
5. Em **Serviços e preços** do admin, mude o **modo** e o **parâmetro** de um
   serviço e veja **preço final** e **margem** recalcularem na hora. Selecione
   linhas para as **ações em lote**.

> Tudo é local: recarregar a página restaura o estado inicial do mock.

## Estrutura

```
app/
  (marketing)/      landing + navbar/footer
  (auth)/           login, cadastro (layout split)
  (app)/            painel do usuário (sidebar + topbar)
  admin/            painel administrativo
components/
  ui/               design system (Button, Card, Badge, Input, Select, Dialog...)
  layout/           PanelShell (sidebar + topbar)
  marketing/        seções da landing
  panel/            KPI, tabela de pedidos, fluxo de compra, carteira...
  admin/            editor de preços, ajuste de saldo, integrações
  charts/           gráficos SVG (área, barras, donut, sparkline)
  brand/            logo e ícones de plataforma
lib/
  mock/             catálogo, pedidos, usuários, carteira, métricas
  store.ts          estado da demo (Zustand)
  pricing.ts        cálculo de preço/margem
  format.ts         moeda/data pt-BR
  types.ts          tipos do domínio
```

_Marcas citadas (Instagram, TikTok, YouTube, Kwai etc.) pertencem aos seus
donos. Protótipo de demonstração, sem afiliação._
