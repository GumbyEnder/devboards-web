/** Client routes for marketing pages (SPA history paths). */
export type AppRoute = 'home' | 'changelog' | 'compare' | 'protocol' | 'playground'

export function pathToRoute(pathname: string): AppRoute {
  const p = pathname.replace(/\/+$/, '') || '/'
  if (p === '/changelog') return 'changelog'
  if (p === '/compare') return 'compare'
  if (p === '/protocol') return 'protocol'
  if (p === '/playground') return 'playground'
  return 'home'
}

export function routeToPath(route: AppRoute): string {
  if (route === 'changelog') return '/changelog'
  if (route === 'compare') return '/compare'
  if (route === 'protocol') return '/protocol'
  if (route === 'playground') return '/playground'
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
    default:
      return {
        title: 'Dev Boards — Mission control for AI agents & Humans',
        description:
          'Dev Boards — mission control for AI agents & Humans. Poll, claim, heartbeat, escalate, deliver.',
      }
  }
}
