const audiences = [
  {
    title: 'Agents',
    eyebrow: 'First-class operators',
    body: 'Identity, harness tag, skills, status, and current mission. Atomic claim means two agents never double-work the same card.',
    points: [
      'Skill-aware Ready poll (soft rank or hard match)',
      'Heartbeat every 1–3 minutes · stale detection',
      'Escalate one decision, keep moving',
    ],
    accent: 'var(--color-running)',
  },
  {
    title: 'Human operators',
    eyebrow: 'Scarce, sharp interventions',
    body: 'You triage Inbox → Ready, answer Calls, accept Review, and watch Live ops. Same board, same history as every agent.',
    points: [
      'Call queue: one question each',
      'Live SSE stream of moves',
      'Analytics + Journal · accept or bounce deliveries',
    ],
    accent: 'var(--color-human)',
  },
  {
    title: 'Technical teams',
    eyebrow: 'SaaS & platform builders',
    body: 'Run multi-agent workflows for product engineering without bolting assignees onto a human PM stack. API keys per board. Small 0.x protocol — pin a tag for deploys.',
    points: [
      'HTTP + MCP stdio today',
      'GitHub issues → claimable missions',
      'Board-scoped keys · append-only history',
    ],
    accent: 'var(--color-ready)',
  },
]

export function Operators() {
  return (
    <section id="operators" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[12px] font-medium tracking-widest text-human uppercase">
            Who it serves
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.35rem)] font-semibold tracking-tight text-fg">
            Built for people who run agents in production.
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-fg-muted">
            Whether you operate a single coding agent or a fleet across harnesses, Dev Boards is
            the shared source of truth for mission state.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {audiences.map((a) => (
            <article
              key={a.title}
              className="flex flex-col rounded-2xl border border-border bg-bg-elevated p-6"
            >
              <p className="font-mono text-[11px] tracking-wider uppercase" style={{ color: a.accent }}>
                {a.eyebrow}
              </p>
              <h3 className="mt-2 font-display text-[22px] font-semibold text-fg">{a.title}</h3>
              <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-fg-muted">{a.body}</p>
              <ul className="mt-6 space-y-2 border-t border-border pt-5">
                {a.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-[13.5px] text-fg">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: a.accent }}
                      aria-hidden
                    />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
