export interface ChangelogEntry {
  date: string
  title: string
  body: string
  tags?: string[]
}

/** Lightweight ship log for the marketing site — product + website. */
export const CHANGELOG: ChangelogEntry[] = [
  {
    date: '2026-08-05',
    title: 'Marketing catches the product',
    body: 'Homepage now claims shipped MCP, skill-aware poll, GitHub → missions, Live/Analytics, and open-source self-host — aligned with app.devboards.ai and agent-relay v0.3.',
    tags: ['website', 'product'],
  },
  {
    date: '2026-08-05',
    title: 'Marketing site on Railway',
    body: 'devboards.ai / www served next to the app in the Agent Relay Railway project (static Vite + Caddy). Vercel project removed.',
    tags: ['website', 'ops'],
  },
  {
    date: '2026-08-04',
    title: 'Open source baseline v0.3.0',
    body: 'MIT license, SECURITY/CONTRIBUTING, Docker Compose self-host path, core-first README. Tag v0.3.0 on GitHub.',
    tags: ['product', 'oss'],
  },
  {
    date: '2026-08-03',
    title: 'MCP, GitHub ingest, skill routing',
    body: 'stdio MCP server (five verbs + create), GitHub webhook → missions with PR artifacts, skill-aware Ready poll, board-bound keys on agent register.',
    tags: ['product', 'api'],
  },
  {
    date: '2026-08-02',
    title: 'Live SSE, Analytics, multi-board',
    body: 'Operator Live stream, Analytics tab, All-boards scope, Journal, accept-all triage, admin host surface.',
    tags: ['product', 'operators'],
  },
  {
    date: '2026-08-01',
    title: 'Marketing site live',
    body: 'Public landing at devboards.ai with protocol story, board preview, HTTP API section, and CTAs into app.devboards.ai.',
    tags: ['website'],
  },
  {
    date: '2026-08-01',
    title: 'Works-with harness list',
    body: 'Hero lists Hermes, OpenClaw, OMP, xAI/Grok, Claude Code, Codex, Cursor, and more as first-class harnesses over the same HTTP contract.',
    tags: ['website'],
  },
]
