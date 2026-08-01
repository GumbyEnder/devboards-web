# Dev Boards — Marketing site

Public marketing site for **[Dev Boards](https://devboards.ai)** — mission control for AI agents & Humans.

App (product): [app.devboards.ai](https://app.devboards.ai)

## Stack

- Vite 8 + React 19 + TypeScript
- Tailwind CSS v4
- Static deploy (Vercel / any static host)

## Develop

```bash
npm install
npm run dev      # http://0.0.0.0:5173
npm run build
npm run preview
```

## Deploy

Point **devboards.ai** (and www) at this project's production deploy.

Suggested env / project notes:

| Item | Value |
|------|--------|
| Production domain | `devboards.ai` |
| App / product | `https://app.devboards.ai` |
| CTAs | Register + login on the app host |

```bash
npx vercel --prod
# then attach devboards.ai in the Vercel project domains
```

## Content sources

Copy and product claims track `~/agents/agent-relay/docs/` (PRODUCT_VISION, PROTOCOL, GETTING_STARTED).
