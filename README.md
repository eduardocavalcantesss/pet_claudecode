# PataFeliz

Landing page para petshop com serviços de banho & tosa, veterinário, hotel para pets e pet shop.

## Tech Stack

| Camada | Tecnologia |
|--------|-----------|
| Framework | Next.js 16.2 (App Router) |
| UI | React 19 + TailwindCSS 4 |
| Linguagem | TypeScript 5 |
| Linting | ESLint 9 |

## Pré-requisitos

- Node.js 20+
- npm 10+

## Instalação

```bash
npm install
npm run dev   # http://localhost:3000
```

## Estrutura

```
src/app/
├── layout.tsx              # layout raiz
├── page.tsx                # página inicial (monta as seções)
├── globals.css             # estilos globais + Tailwind
└── _components/
    ├── header.tsx          # navegação e logo
    ├── hero.tsx            # seção principal com CTA
    ├── services.tsx        # cards de serviços (banho, vet, hotel, shop)
    ├── why-us.tsx          # diferenciais da empresa
    └── footer.tsx          # rodapé
```

## Seções da página

- **Header** — navegação fixa com logo e links de âncora
- **Hero** — headline, subtítulo e botões de CTA
- **Serviços** — grade com os 4 serviços oferecidos
- **Por que nós** — diferenciais e proposta de valor
- **Footer** — contato e informações gerais

## Comandos

```bash
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção
npm run start    # serve o build de produção
npm run lint     # ESLint
```

## Deploy

Deploy recomendado via [Vercel](https://vercel.com). Conecte o repositório e o projeto estará disponível automaticamente.
