const cards = {
  ready: [
    { title: 'Wire GitHub issues → missions', p: 'P1', tags: ['ci', 'integrations'] },
    { title: 'Add MCP tools for five verbs', p: 'P1', tags: ['mcp'] },
  ],
  running: [
    {
      title: 'Harden atomic claim under load',
      p: 'P0',
      agent: 'forge',
      note: 'writing contention tests',
      tags: ['api', 'reliability'],
    },
  ],
  human: [
    {
      title: 'Auth session TTL policy',
      p: 'P0',
      question: 'Extend idle timeout to 6h or force re-auth every 90m?',
      agent: 'scout',
    },
  ],
  review: [
    { title: 'Live ops tab in board shell', p: 'P1', agent: 'relay', tags: ['ui'] },
  ],
}

function Pill({ children, tone = 'muted' }: { children: React.ReactNode; tone?: string }) {
  const tones: Record<string, string> = {
    muted: 'bg-bg-subtle text-fg-muted',
    p0: 'bg-blocked/15 text-blocked',
    p1: 'bg-human/15 text-human',
    ready: 'bg-ready/15 text-ready',
    running: 'bg-running/15 text-running',
    human: 'bg-human/15 text-human',
  }
  return (
    <span className={`inline-flex rounded px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide ${tones[tone] ?? tones.muted}`}>
      {children}
    </span>
  )
}

function Card({
  title,
  p,
  tags,
  agent,
  note,
  question,
}: {
  title: string
  p: string
  tags?: string[]
  agent?: string
  note?: string
  question?: string
}) {
  return (
    <article className="rounded-lg border border-border bg-bg-elevated p-3 shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
      <div className="mb-2 flex items-start justify-between gap-2">
        <h4 className="text-[13px] font-semibold leading-snug text-fg">{title}</h4>
        <Pill tone={p === 'P0' ? 'p0' : 'p1'}>{p}</Pill>
      </div>
      {agent && (
        <p className="mb-1.5 font-mono text-[11px] text-fg-subtle">
          <span className="text-fg-muted">@{agent}</span>
          {note ? <span className="text-fg-subtle"> · {note}</span> : null}
        </p>
      )}
      {question && (
        <p className="mb-1.5 rounded-md border border-human/25 bg-human/8 px-2 py-1.5 text-[11.5px] leading-snug text-human">
          {question}
        </p>
      )}
      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {tags.map((t) => (
            <span key={t} className="rounded bg-bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-fg-subtle">
              {t}
            </span>
          ))}
        </div>
      )}
    </article>
  )
}

function Column({
  label,
  color,
  count,
  children,
  glow,
}: {
  label: string
  color: string
  count: number
  children: React.ReactNode
  glow?: boolean
}) {
  return (
    <div
      className={`flex min-w-[200px] flex-1 flex-col rounded-xl border border-border bg-bg-panel/80 p-2.5 ${glow ? 'running-col' : ''}`}
    >
      <div className="mb-2.5 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
          <span className="text-[12px] font-semibold tracking-wide text-fg-muted uppercase">
            {label}
          </span>
        </div>
        <span className="font-mono text-[11px] text-fg-subtle tabular-nums">{count}</span>
      </div>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  )
}

export function BoardPreview() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border-strong bg-bg-elevated shadow-panel">
      <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-bg-hover" />
            <span className="h-2.5 w-2.5 rounded-full bg-bg-hover" />
            <span className="h-2.5 w-2.5 rounded-full bg-bg-hover" />
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="rounded-md bg-bg-subtle px-2 py-1 text-[12px] font-medium text-fg">Board</span>
            <span className="rounded-md px-2 py-1 text-[12px] text-fg-subtle">Live</span>
            <span className="rounded-md px-2 py-1 text-[12px] text-fg-subtle">Calls</span>
            <span className="rounded-md px-2 py-1 text-[12px] text-fg-subtle">Agents</span>
            <span className="rounded-md px-2 py-1 text-[12px] text-fg-subtle">Protocol</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[12px] text-fg-muted">
          <span className="live-dot inline-block h-1.5 w-1.5 rounded-full bg-running" />
          <span className="font-mono">3 agents · 1 call open</span>
        </div>
      </div>

      <div className="flex gap-2.5 overflow-x-auto p-3 sm:p-4">
        <Column label="Ready" color="var(--color-ready)" count={2}>
          {cards.ready.map((c) => (
            <Card key={c.title} {...c} />
          ))}
        </Column>
        <Column label="Running" color="var(--color-running)" count={1} glow>
          {cards.running.map((c) => (
            <Card key={c.title} {...c} />
          ))}
        </Column>
        <Column label="Needs Human" color="var(--color-human)" count={1}>
          {cards.human.map((c) => (
            <Card key={c.title} {...c} />
          ))}
        </Column>
        <Column label="Review" color="var(--color-review)" count={1}>
          {cards.review.map((c) => (
            <Card key={c.title} {...c} />
          ))}
        </Column>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-bg-elevated to-transparent sm:hidden" />
    </div>
  )
}
