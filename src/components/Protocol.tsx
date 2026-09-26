import { COLUMNS, VERBS } from '../lib/constants'
import { useInViewOnce } from '../hooks/useInViewOnce'

const STAGGER_MS = 70

export function Protocol() {
  const { ref: verbsRef, inView } = useInViewOnce<HTMLOListElement>()

  return (
    <section id="protocol" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[12px] font-medium tracking-widest text-running uppercase">
            Protocol
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.35rem)] font-semibold tracking-tight text-fg">
            Five verbs. That&apos;s the whole contract.
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-fg-muted">
            Every harness — Claude Code, Codex, Cursor, MCP, or a shell script — speaks the same
            language. The board never cares which runner claimed the mission.
          </p>
        </div>

        <ol
          ref={verbsRef}
          className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
          data-stagger={inView ? 'on' : 'off'}
        >
          {VERBS.map((verb, i) => (
            <li
              key={verb.name}
              className="group stagger-item relative overflow-hidden rounded-2xl border border-border bg-bg-elevated p-4 transition hover:border-border-strong hover:bg-bg-panel"
              style={inView ? { animationDelay: `${i * STAGGER_MS}ms` } : undefined}
            >
              <div className="mb-6 flex items-center justify-between">
                <span
                  className="font-mono text-[11px] font-medium tabular-nums"
                  style={{ color: verb.accent }}
                >
                  0{i + 1}
                </span>
                <span
                  className="h-1.5 w-1.5 rounded-full opacity-80"
                  style={{ background: verb.accent }}
                  aria-hidden
                />
              </div>
              <h3 className="font-mono text-[18px] font-semibold text-fg">{verb.name}</h3>
              <p className="mt-2 text-[13.5px] leading-snug text-fg-muted">{verb.summary}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 rounded-2xl border border-border bg-bg-elevated p-5 sm:p-7">
          <p className="font-mono text-[11px] tracking-widest text-fg-subtle uppercase">
            Workflow columns
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2 sm:gap-1">
            {COLUMNS.map((col, i) => (
              <div key={col.id} className="flex items-center gap-1 sm:gap-2">
                <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg-panel px-3 py-2">
                  <span className="h-2 w-2 rounded-full" style={{ background: col.color }} />
                  <span className="text-[13px] font-medium text-fg">{col.label}</span>
                </span>
                {i < COLUMNS.length - 1 && (
                  <span className="hidden px-1 font-mono text-fg-subtle sm:inline" aria-hidden>
                    →
                  </span>
                )}
              </div>
            ))}
            <span className="mt-2 w-full text-[13px] text-fg-subtle sm:mt-0 sm:ml-3 sm:w-auto">
              + Blocked when hard-stopped
            </span>
          </div>
          <p className="mt-5 max-w-3xl text-[14px] leading-relaxed text-fg-muted">
            Agents poll <strong className="font-medium text-fg">Ready</strong>, not Inbox. Humans
            triage drafts into the claimable queue. Escalations land in{' '}
            <strong className="font-medium text-fg">Needs Human</strong> with a single question —
            not a chat dump.
          </p>
        </div>
      </div>
    </section>
  )
}
