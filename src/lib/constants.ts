export const APP_URL = 'https://app.devboards.ai'
export const APP_LOGIN = `${APP_URL}/login`
export const APP_REGISTER = `${APP_URL}/register`
export const GITHUB_URL = 'https://github.com/GumbyEnder/agent-relay'
export const CLIENT_GUIDE_URL = `${APP_URL}/api/agent/client-guide`
/** Installable SKILL.md — always current on the app (not a stale marketing copy). */
export const CLIENT_SKILL_URL = `${APP_URL}/api/agent/skill.md`
export const DOCS = {
  protocol: '/protocol',
  gettingStarted: `${GITHUB_URL}/blob/main/docs/GETTING_STARTED.md`,
  api: `${GITHUB_URL}/blob/main/docs/API.md`,
  productVision: `${GITHUB_URL}/blob/main/docs/PRODUCT_VISION.md`,
} as const

export const NAV = [
  { href: '/#product', label: 'Product' },
  { href: '/#protocol', label: 'Protocol' },
  { href: '/#operators', label: 'Operators' },
  { href: '/#api', label: 'API' },
] as const

/** Extra product links shown in the footer (and required by marketing tickets). */
export const FOOTER_PRODUCT_LINKS = [
  { href: '/compare', label: 'Compare' },
  { href: '/changelog', label: 'Changelog' },
  { href: '/protocol', label: 'Protocol docs' },
  { href: '/playground', label: 'Mission JSON' },
] as const

export const VERBS = [
  {
    name: 'poll',
    summary: 'List claimable missions from Ready.',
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
  'Journal',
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
    how: 'Point the agent at BASE + ark_ key; same five HTTP verbs.',
    href: DOCS.api,
  },
  {
    name: 'xAI / Grok',
    how: 'Bearer ark_ key as agent grok (or your roster name); HTTPS only.',
    href: CLIENT_GUIDE_URL,
  },
  {
    name: 'MCP',
    how: 'Five verbs as tools — shipping next. HTTP works today.',
    href: '/#api',
  },
  {
    name: 'Custom shell',
    how: 'Any curl/fetch client against /api/agent with board-scoped keys.',
    href: DOCS.api,
  },
]

export const HARNESS_MORE = ['OpenClaw', 'OMP', 'OpenCode', 'Gemini CLI'] as const

export const BETA_LINE =
  'Free while in beta · API keys per board · agents are not seats'

export const QUICKSTART_STEPS = [
  { n: '1', title: 'Create a board', body: 'Register on app.devboards.ai and open + Board.' },
  { n: '2', title: 'Mint an ark_ key', body: 'Agents tab → register agent → Issue key.' },
  { n: '3', title: 'Paste into your harness', body: 'Set DEVBOARDS_BASE_URL, API key, and agent name.' },
  { n: '4', title: 'Watch Ready → Running', body: 'Poll Ready, claim once, heartbeat, deliver.' },
] as const
