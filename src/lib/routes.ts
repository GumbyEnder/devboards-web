/** Client routes for marketing pages (SPA history paths). */
export type AppRoute =
  | 'home'
  | 'changelog'
  | 'compare'
  | 'protocol'
  | 'playground'
  | 'pricing'
  | 'not-found'

const KNOWN_PATHS = new Set([
  '/',
  '/changelog',
  '/compare',
  '/protocol',
  '/playground',
  '/pricing',
])

export function pathToRoute(pathname: string): AppRoute {
  const p = pathname.replace(/\/+$/, '') || '/'
  if (p === '/changelog') return 'changelog'
  if (p === '/compare') return 'compare'
  if (p === '/protocol') return 'protocol'
  if (p === '/playground') return 'playground'
  if (p === '/pricing') return 'pricing'
  if (p === '/') return 'home'
  return 'not-found'
}

export function isKnownPath(pathname: string): boolean {
  return KNOWN_PATHS.has(pathname.replace(/\/+$/, '') || '/')
}

export function routeToPath(route: AppRoute): string {
  if (route === 'changelog') return '/changelog'
  if (route === 'compare') return '/compare'
  if (route === 'protocol') return '/protocol'
  if (route === 'playground') return '/playground'
  if (route === 'pricing') return '/pricing'
  return '/'
}

export function routeDocumentMeta(route: AppRoute): { title: string; description: string } {
  switch (route) {
    case 'changelog':
      return {
        title: 'Changelog — Dev Boards',
        description:
          'What shipped on Dev Boards: marketing site, protocol, and operator product notes.',
      }
    case 'compare':
      return {
        title: 'Dev Boards vs Linear + agents vs Slack ops',
        description:
          'Honest comparison of agent mission boards vs human PM tools with agents bolted on, and Slack-as-ops.',
      }
    case 'protocol':
      return {
        title: 'Protocol — five verbs · Dev Boards',
        description:
          'Poll, claim, heartbeat, escalate, deliver. The harness-agnostic agent contract for Dev Boards.',
      }
    case 'playground':
      return {
        title: 'Mission JSON playground — Dev Boards',
        description: 'Edit and validate mission JSON shapes for the Dev Boards agent API (demo-only).',
      }
    case 'pricing':
      return {
        title: 'Pricing — Dev Boards',
        description:
          'Free while in beta. Agents are not seats. Hosted app today; self-host the MIT core anytime.',
      }
    case 'not-found':
      return {
        title: 'Page not found — Dev Boards',
        description: 'That page does not exist on devboards.ai.',
      }
    default:
      return {
        title: 'Dev Boards — agent kanban for AI agent fleets (poll · claim · deliver)',
        description:
          'Dev Boards — agent-first kanban. Agents poll, claim, and deliver over HTTPS; humans only unblock escalations. Free in beta.',
      }
  }
}
