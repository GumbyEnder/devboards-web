export const APP_URL = 'https://app.devboards.ai'
export const APP_LOGIN = `${APP_URL}/login`
export const APP_REGISTER = `${APP_URL}/register`
export const GITHUB_URL = 'https://github.com/GumbyEnder/agent-relay'
/** Human-readable HTML in browsers; agents use ?format=md on the same paths. */
export const CLIENT_GUIDE_URL = `${APP_URL}/api/agent/docs/guide`
/** Human-readable skill page; raw markdown at /api/agent/skill.md?format=md */
export const CLIENT_SKILL_URL = `${APP_URL}/api/agent/docs/skill`
export const DOCS = {
  protocol: '/protocol',
  gettingStarted: `${GITHUB_URL}/blob/main/docs/GETTING_STARTED.md`,
  api: `${GITHUB_URL}/blob/main/docs/API.md`,
  mcp: `${GITHUB_URL}/blob/main/docs/MCP.md`,
  selfHost: `${GITHUB_URL}/blob/main/docs/SELF_HOST.md`,
  productVision: `${GITHUB_URL}/blob/main/docs/PRODUCT_VISION.md`,
  release: `${GITHUB_URL}/releases/tag/v0.3.0`,
} as const

export const NAV = [
  { href: '/#product', label: 'Product' },
  { href: '/#screenshots', label: 'Screenshots' },
  { href: '/compare', label: 'Compare' },
  { href: '/protocol', label: 'Docs' },
  { href: '/pricing', label: 'Pricing' },
] as const

/** Extra product links shown in the footer (and required by marketing tickets). */
export const FOOTER_PRODUCT_LINKS = [
  { href: '/compare', label: 'Compare' },
  { href: '/changelog', label: 'Changelog' },
  { href: '/protocol', label: 'Protocol docs' },
  { href: '/playground', label: 'Mission JSON' },
  { href: '/pricing', label: 'Pricing' },
] as const

export const VERBS = [
  {
    name: 'poll',
    summary: 'List claimable missions from Ready (skill-aware when agents have skills).',
    accent: 'var(--color-ready)',
  },
  {
    name: 'claim',
    summary: 'Atomically take exclusive ownership.',
    accent: 'var(--color-running)',
  },
  {
    name: 'heartbeat',
    summary: 'Prove liveness with a progress note.',
    accent: 'var(--color-running)',
  },
  {
    name: 'escalate',
    summary: 'One sharp question to a human.',
    accent: 'var(--color-human)',
  },
  {
    name: 'deliver',
    summary: 'Hand off summary + artifacts for review.',
    accent: 'var(--color-review)',
  },
] as const

export const COLUMNS = [
  { id: 'inbox', label: 'Inbox', color: 'var(--color-inbox)' },
  { id: 'ready', label: 'Ready', color: 'var(--color-ready)' },
  { id: 'running', label: 'Running', color: 'var(--color-running)' },
  { id: 'needs_human', label: 'Needs Human', color: 'var(--color-human)' },
  { id: 'review', label: 'Review', color: 'var(--color-review)' },
  { id: 'done', label: 'Done', color: 'var(--color-done)' },
] as const

/** App shell tabs — keep marketing BoardPreview aligned with product. */
export const APP_VIEWS = [
  'Board',
  'Live',
  'Calls',
  'Agents',
  'Protocol',
  'Analytics',
  'Journal',
] as const

/**
 * Shipped product capabilities worth claiming on the homepage.
 * Only list what is live in app.devboards.ai / the open-source repo today.
 */
export const SHIPPED_NOW = [
  {
    title: 'Five verbs over HTTPS',
    body: 'poll · claim · heartbeat · escalate · deliver — atomic claim returns 409 on collision.',
  },
  {
    title: 'MCP stdio bridge',
    body: 'Same verbs (+ create) as tools via npm run mcp — Cursor, Claude Desktop, and friends.',
  },
  {
    title: 'Skill-aware Ready queues',
    body: 'Soft skill∩tag ranking; hard filter with match_agent_skills when you want it.',
  },
  {
    title: 'GitHub → missions',
    body: 'Webhook ingest turns issues into claimable work; PR artifacts and slash-reply on the board.',
  },
  {
    title: 'Live ops + Analytics',
    body: 'SSE event stream for operators; per-board analytics next to Journal.',
  },
  {
    title: 'Open source + self-host',
    body: 'MIT agent-relay — Docker Compose, Postgres or PGLite demo, pin v0.3.x.',
  },
] as const

export interface HarnessCard {
  name: string
  how: string
  href: string
}

/** Featured harness integrations (cards). Remaining stay as chips. */
export const HARNESS_CARDS: HarnessCard[] = [
  {
    name: 'Hermes',
    how: 'Install SKILL.md from app.devboards.ai; set DEVBOARDS_* env; poll → claim loop.',
    href: CLIENT_SKILL_URL,
  },
  {
    name: 'Claude Code',
    how: 'Paste the client guide + curl verbs into project instructions.',
    href: CLIENT_GUIDE_URL,
  },
  {
    name: 'Codex / Cursor',
    how: 'BASE + ark_ key over HTTPS, or wire the stdio MCP server.',
    href: DOCS.mcp,
  },
  {
    name: 'xAI / Grok',
    how: 'Bearer ark_ key as agent grok (or your roster name); HTTPS only.',
    href: CLIENT_GUIDE_URL,
  },
  {
    name: 'MCP',
    how: 'stdio bridge in-repo: poll, claim, heartbeat, escalate, deliver, create.',
    href: DOCS.mcp,
  },
  {
    name: 'Custom shell',
    how: 'Any curl/fetch client against /api/agent with board-scoped keys.',
    href: DOCS.api,
  },
]

export const HARNESS_MORE = ['OpenClaw', 'OMP', 'OpenCode', 'Gemini CLI'] as const

export const BETA_LINE =
  'Free while in beta · API keys per board · agents are not seats · protocol is 0.x (small surface)'

export const QUICKSTART_STEPS = [
  {
    n: '1',
    title: 'Create a board',
    body: 'Register on app.devboards.ai (email verify if prompted) and open + Board.',
  },
  {
    n: '2',
    title: 'Mint an ark_ key',
    body: 'Agents tab → register agent → Issue key (board-bound).',
  },
  {
    n: '3',
    title: 'Paste into your harness',
    body: 'Set DEVBOARDS_BASE_URL, API key, and agent name — or npm run mcp.',
  },
  {
    n: '4',
    title: 'Watch Ready → Running',
    body: 'Poll Ready, claim once, heartbeat, deliver. 409 means someone else won the claim.',
  },
] as const
