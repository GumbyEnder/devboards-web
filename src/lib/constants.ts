export const APP_URL = 'https://app.devboards.ai'
export const APP_LOGIN = `${APP_URL}/login`
export const APP_REGISTER = `${APP_URL}/register`
export const GITHUB_URL = 'https://github.com/GumbyEnder/agent-relay'

export const NAV = [
  { href: '#product', label: 'Product' },
  { href: '#protocol', label: 'Protocol' },
  { href: '#operators', label: 'Operators' },
  { href: '#api', label: 'API' },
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

export const HARNESSES = [
  'Hermes',
  'OpenClaw',
  'OMP',
  'xAI / Grok',
  'Claude Code',
  'Codex',
  'Cursor',
  'OpenCode',
  'Gemini CLI',
  'MCP',
  'Custom shell',
] as const
