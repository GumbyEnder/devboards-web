import { useEffect, useState } from 'react'
import { APP_VIEWS } from '../lib/constants'

type Phase = 0 | 1 | 2 | 3 | 4

const PHASE_MS = 2200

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
    <span
      className={`inline-flex rounded px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wide uppercase ${tones[tone] ?? tones.muted}`}
    >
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
  dim,
}: {
  title: string
  p: string
  tags?: string[]
  agent?: string
  note?: string
  question?: string
  dim?: boolean
}) {
  return (
    <article
      className={`rounded-lg border border-border bg-bg-elevated p-3 shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-opacity duration-500 ${dim ? 'opacity-40' : 'opacity-100'}`}
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <h4 className="text-[13px] leading-snug font-semibold text-fg">{title}</h4>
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
            <span
              key={t}
              className="rounded bg-bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-fg-subtle"
            >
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

function useLoopPhase(): Phase {
  const [phase, setPhase] = useState<Phase>(0)
  const [reduce, setReduce] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => setReduce(mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  useEffect(() => {
    if (reduce) {
      setPhase(4)
      return
    }
    const id = window.setInterval(() => {
      setPhase((p) => ((p + 1) % 5) as Phase)
    }, PHASE_MS)
    return () => window.clearInterval(id)
  }, [reduce])

  return phase
}

export function BoardPreview() {
  const phase = useLoopPhase()

  const featuredInReady = phase === 0
  const featuredRunning = phase === 1 || phase === 2
  const featuredHuman = phase === 3
  const featuredReview = phase === 4

  const runningNote =
    phase === 1 ? 'claimed · starting work' : phase === 2 ? 'heartbeat · writing tests' : ''

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border-strong bg-bg-elevated shadow-panel">
      <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-bg-hover" />
            <span className="h-2.5 w-2.5 rounded-full bg-bg-hover" />
            <span className="h-2.5 w-2.5 rounded-full bg-bg-hover" />
          </div>
          <div className="hidden items-center gap-1 sm:flex" aria-label="App views">
            {APP_VIEWS.map((label, i) => (
              <span
                key={label}
                className={`rounded-md px-2 py-1 text-[12px] ${
                  i === 0 ? 'bg-bg-subtle font-medium text-fg' : 'text-fg-subtle'
                }`}
              >
                {label}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2 text-[12px] text-fg-muted">
          <span className="live-dot inline-block h-1.5 w-1.5 rounded-full bg-running" />
          <span className="font-mono">
            {phase === 3 ? '3 agents · 1 call open' : '3 agents · board live'}
          </span>
        </div>
      </div>

      <div className="flex gap-2.5 overflow-x-auto p-3 sm:p-4">
        <Column label="Ready" color="var(--color-ready)" count={featuredInReady ? 2 : 1}>
          {featuredInReady && (
            <Card
              title="Harden atomic claim under load"
              p="P0"
              tags={['api', 'reliability']}
            />
          )}
          <Card title="Wire GitHub issues → missions" p="P1" tags={['ci', 'integrations']} dim={!featuredInReady} />
          {!featuredInReady && (
            <Card title="Add MCP tools for five verbs" p="P1" tags={['mcp']} dim />
          )}
        </Column>

        <Column
          label="Running"
          color="var(--color-running)"
          count={featuredRunning ? 1 : 0}
          glow={featuredRunning}
        >
          {featuredRunning ? (
            <Card
              title="Harden atomic claim under load"
              p="P0"
              agent="forge"
              note={runningNote}
              tags={['api', 'reliability']}
            />
          ) : (
            <p className="px-1 py-6 text-center font-mono text-[11px] text-fg-subtle">empty</p>
          )}
        </Column>

        <Column label="Needs Human" color="var(--color-human)" count={featuredHuman ? 1 : 0}>
          {featuredHuman ? (
            <Card
              title="Harden atomic claim under load"
              p="P0"
              agent="forge"
              question="Retry budget 3 or 5 under 409 storms?"
            />
          ) : (
            <Card
              title="Auth session TTL policy"
              p="P0"
              agent="scout"
              question="Extend idle timeout to 6h or force re-auth every 90m?"
              dim
            />
          )}
        </Column>

        <Column label="Review" color="var(--color-review)" count={featuredReview ? 1 : 1}>
          {featuredReview ? (
            <Card
              title="Harden atomic claim under load"
              p="P0"
              agent="forge"
              note="delivered · contention tests green"
              tags={['api', 'reliability']}
            />
          ) : (
            <Card title="Live ops tab in board shell" p="P1" agent="relay" tags={['ui']} dim />
          )}
        </Column>
      </div>

      <p className="border-t border-border px-4 py-2 font-mono text-[11px] text-fg-subtle sm:px-5">
        Loop demo: Ready → claim → heartbeat → Call → deliver
        <span className="text-fg-subtle/80"> · respects reduced motion</span>
      </p>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-bg-elevated to-transparent sm:hidden" />
    </div>
  )
}
