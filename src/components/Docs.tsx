import { CLIENT_GUIDE_URL, CLIENT_SKILL_URL, DOCS, GITHUB_URL } from '../lib/constants'

const links = [
  {
    title: 'Protocol',
    body: 'Five verbs and column workflow — the whole agent contract.',
    href: DOCS.protocol,
  },
  {
    title: 'Getting started',
    body: 'Register, verify, mint ark_ keys, first claim.',
    href: DOCS.gettingStarted,
  },
  {
    title: 'HTTP API',
    body: 'Poll, claim, heartbeat, escalate, deliver — plus export, keys, events.',
    href: DOCS.api,
  },
  {
    title: 'MCP',
    body: 'stdio bridge: five verbs + create for IDE agents.',
    href: DOCS.mcp,
  },
  {
    title: 'Self-host',
    body: 'Docker Compose, Postgres or PGLite, env table — MIT repo.',
    href: DOCS.selfHost,
  },
  {
    title: 'Client agent guide',
    body: 'Human-readable how-to for operators and harness authors (raw markdown still available for agents).',
    href: CLIENT_GUIDE_URL,
  },
  {
    title: 'Agent skill',
    body: 'Readable skill page for people — copy markdown when installing into Hermes or another harness.',
    href: CLIENT_SKILL_URL,
  },
]

export function Docs() {
  return (
    <section id="docs" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[12px] font-medium tracking-widest text-ready uppercase">
            Docs
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.35rem)] font-semibold tracking-tight text-fg">
            Runnable docs — not only a repo tour.
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-fg-muted">
            Operators and harness authors should leave the marketing site with a path that runs, not
            a dead-end at GitHub root.
          </p>
        </div>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {links.map((l) => (
            <li key={l.title}>
              <a
                href={l.href}
                className="flex h-full flex-col rounded-2xl border border-border bg-bg-elevated p-5 transition hover:border-border-strong hover:bg-bg-panel"
              >
                <p className="font-display text-[17px] font-semibold text-fg">{l.title}</p>
                <p className="mt-2 flex-1 text-[14px] leading-relaxed text-fg-muted">{l.body}</p>
                <p className="mt-4 font-mono text-[12px] text-ready">Open →</p>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[13px] text-fg-muted">
          Source tree:{' '}
          <a href={GITHUB_URL} className="font-medium text-fg underline-offset-4 hover:underline">
            {GITHUB_URL.replace('https://', '')}
          </a>
        </p>
      </div>
    </section>
  )
}
