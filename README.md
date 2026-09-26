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

## Deploy (Railway)

Hosted next to the product in the **Agent Relay** Railway project as service **`devboards-web`**.

```bash
# from this directory (linked to Agent Relay / devboards-web)
railway up --detach -m "marketing site"
```

Stack: multi-stage **Dockerfile** (Vite build → Caddy). SPA routes use `try_files` → `index.html`.

### Domains

| Host | Where |
|------|--------|
| `devboards.ai` / `www` | This service (custom domain in Railway) |
| `app.devboards.ai` | `agent-relay` service |
| `admin.devboards.ai` | `agent-relay-admin` service |

After Railway shows DNS targets for `devboards.ai`:

1. Point apex + www at Railway (remove from Vercel so certs don’t fight).
2. Wait for Railway TLS + domain status **ACTIVE**.
3. Optional: drop the Vercel project once traffic is clean.

```bash
railway domain --service devboards-web          # generate *.up.railway.app
railway domain add devboards.ai --service devboards-web
railway domain add www.devboards.ai --service devboards-web
```

## Content sources

Copy and product claims track `~/agents/agent-relay/docs/` (PRODUCT_VISION, PROTOCOL, GETTING_STARTED).
