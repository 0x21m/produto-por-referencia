# Bibliotecas compatíveis

Bibliotecas que funcionam bem juntas na pilha padrão (React, Vite, TypeScript, Tailwind 4 e shadcn/ui), organizadas pela necessidade. Prefira estas. Elas são as que o shadcn, o 21st e o kit já usam, e a IA as conhece bem.

**Antes de adicionar qualquer uma:**
- **Suba a escada:** o projeto, o navegador ou o shadcn já resolvem? Uma biblioteca nova só entra quando economiza código de verdade.
- **Confira a compatibilidade:** `npm view <pacote> peerDependencies` mostra as versões de React que ela aceita. Use a versão mais nova, sem fixar número no texto.
- **Instale pelo shadcn quando existir o componente** (`npx shadcn@latest add calendar`): ele já traz a biblioteca certa.
- **Uma por necessidade:** nada de duas bibliotecas de datas ou de ícones no mesmo projeto.

## Base

| Pacote | Para quê |
|---|---|
| `react`, `react-dom`, `typescript` | O app |
| `vite`, `@vitejs/plugin-react` | Rodar e montar o app |
| `tailwindcss`, `@tailwindcss/vite`, `tw-animate-css` | Estilo e animações de entrada e saída |
| `@fontsource-variable/<fonte>` | Fontes salvas no projeto (o artefato bloqueia fontes de outros sites) |

## Componentes de interface

| Pacote | Para quê | Vem com o shadcn |
|---|---|---|
| `radix-ui` ou Base UI (escolhido no `init` com `--base`) | A base acessível dos componentes | `init` |
| `lucide-react` | Ícones | `init` (troque `iconLibrary` para `lucide` se o preset escolher outra) |
| `cmdk` | Busca com Ctrl K (Command) | `command` |
| `vaul` | Gaveta do celular | `drawer` |
| `sonner` | Avisos com Desfazer | `sonner` |
| `next-themes` | Tema claro e escuro | `sonner` |
| `react-day-picker` | Calendário e escolha de datas | `calendar` |
| `recharts` | Gráficos | `chart` |
| `embla-carousel-react` | Carrossel | `carousel` |
| `react-resizable-panels` | Painéis redimensionáveis | `resizable` |
| `input-otp` | Campo de código | `input-otp` |

## Formulários, datas e listas

| Pacote | Para quê |
|---|---|
| `react-hook-form`, `zod`, `@hookform/resolvers` | Formulários com validação (o `form` e o `field` do shadcn) |
| `date-fns` (com `ptBR` de `date-fns/locale`) | Datas: somar dias, comparar, formatar. Para só exibir, `Intl.DateTimeFormat` basta |
| `@tanstack/react-table` | Tabelas com ordenação, filtro e seleção (o "data table" do shadcn) |
| `@tanstack/react-virtual` | Listas com milhares de itens |
| `@dnd-kit/core`, `@dnd-kit/sortable` | Arrastar e soltar: kanban, reordenar |

## Movimento

| Pacote | Para quê |
|---|---|
| CSS (`transition`, `@keyframes`) | Primeira escolha: hover, entrada e saída simples |
| `motion` (o antigo Framer Motion) | Layout que se reorganiza, gestos, molas, sequências |

## Dados e nuvem

| Pacote | Para quê |
|---|---|
| `@electric-sql/pglite` | Postgres no navegador ou no Node: testar o caminho Supabase sem conta |
| `@supabase/supabase-js` | Falar com o Supabase (banco, login, arquivos) |
| `wrangler`, `@cloudflare/workers-types` | Publicar no Cloudflare e escrever o Worker |
| `jose` | Conferir o login do Cloudflare Access no Worker |

## Testes e qualidade

| Pacote | Para quê |
|---|---|
| `vitest` | Testes de lógica |
| `@playwright/test` | Testes de fluxo, QA e prints (os scripts do kit) |
| `@testing-library/react` | Testar um componente isolado, quando preciso |
| `oxlint` ou `eslint` | Achar erros no código |
| `prettier`, `prettier-plugin-tailwindcss` | Formatar o código e ordenar as classes |

## O que deixar de fora

| Em vez de | Use |
|---|---|
| `moment` | `date-fns` ou `Intl` |
| `axios` | `fetch` |
| `lodash` | Os recursos do próprio JavaScript |
| Uma segunda biblioteca de ícones ou de componentes | A que o projeto já usa |
| Bibliotecas de CSS-in-JS (`styled-components`, `emotion`) | Tailwind e os tokens do CSS |
| Imagens, fontes ou scripts carregados de outros sites | Arquivos salvos no projeto: o artefato bloqueia os de fora |
