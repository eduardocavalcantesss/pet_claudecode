# [Nome do Projeto]

## Tech Stack

| Camada | Tecnologia |
|--------|-----------|
| Framework | Next.js 16.2 (App Router) |
| UI | React 19 + TailwindCSS 4 + shadcn/ui |
| Linguagem | TypeScript 5 |
| Validação | React Hook Form + Zod |
| Linting | ESLint 9 |

## Pré-requisitos

- Node.js 20+
- npm 10+

## Instalação

```bash
cp .env.example .env.local   # configure as variáveis de ambiente
npm install
npm run dev                  # http://localhost:3000
```

## Estrutura de pastas

```
src/
└── app/                     # App Router — rotas agrupadas por (grupo)/
    ├── layout.tsx            # layout raiz
    ├── page.tsx              # página inicial
    └── globals.css           # estilos globais + Tailwind

components/
├── ui/                      # primitivos reutilizáveis (shadcn)
└── ...                      # componentes de feature

actions/                     # Server Actions — mutations e acesso ao DB
lib/                         # helpers, clients (supabase, stripe), configs
types/                       # tipos globais e schemas Zod compartilhados
```

## Comandos

```bash
npm run dev          # servidor de desenvolvimento
npm run build        # build de produção
npm run start        # serve o build de produção
npm run lint         # ESLint
```

## Convenções

- **Server Components por padrão** — adicionar `'use client'` apenas para hooks, eventos ou browser APIs
- **Mutations via Server Actions** em `actions/` — nunca chamar o banco direto em Client Components
- **Tailwind only** — sem CSS inline ou styled-components
- **Sem `any` explícito** — usar `unknown` + type guard
- **Nomes de arquivo:** kebab-case · **Componentes:** PascalCase
- **Variáveis de ambiente:** `NEXT_PUBLIC_*` apenas para valores seguros no client; segredos somente em Server Actions ou Route Handlers

## Variáveis de ambiente

Copie `.env.example` para `.env.local` e preencha:

```bash
# Exemplo
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Deploy

O deploy recomendado é via [Vercel](https://vercel.com). Conecte o repositório e as variáveis de ambiente são configuradas no painel do projeto.
