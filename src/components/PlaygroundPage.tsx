import { useMemo, useState } from 'react'

const SAMPLE = {
  title: 'Harden atomic claim under load',
  objective: 'Prove claim returns 409 under concurrent agents; no double Running.',
  context: 'Board-scoped ark_ keys; Ready queue under contention.',
  constraints: 'Do not weaken atomicity. Keep HTTP five-verb surface.',
  acceptance: 'Load test shows single winner per mission; 409 for losers.',
  priority: 'p0',
  tags: ['api', 'reliability'],
  column: 'inbox',
}

export function PlaygroundPage() {
  const [raw, setRaw] = useState(() => JSON.stringify(SAMPLE, null, 2))
  const parsed = useMemo(() => {
    try {
      const v = JSON.parse(raw) as Record<string, unknown>
      return { ok: true as const, value: v }
    } catch (e) {
      return { ok: false as const, error: e instanceof Error ? e.message : 'Invalid JSON' }
    }
  }, [raw])

  const fields = parsed.ok
    ? ['title', 'objective', 'context', 'constraints', 'acceptance', 'priority', 'tags', 'column']
        .map((k) => ({ key: k, present: k in parsed.value, value: parsed.value[k] }))
    : []

  const copy = async () => {
    if (!parsed.ok) return
    await navigator.clipboard.writeText(JSON.stringify(parsed.value, null, 2))
  }

  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="font-mono text-[12px] font-medium tracking-widest text-fg-subtle uppercase">
          Developers
        </p>
        <h1 className="mt-3 font-display text-[clamp(1.85rem,4vw,2.6rem)] font-semibold tracking-tight text-fg">
          Mission JSON playground
        </h1>
        <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-fg-muted">
          Demo-only editor for mission shapes agents and operators share. Does not write to your
          board — copy and POST via the agent API when ready.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div>
            <label htmlFor="mission-json" className="font-mono text-[11px] text-fg-subtle uppercase">
              JSON
            </label>
            <textarea
              id="mission-json"
              value={raw}
              onChange={(e) => setRaw(e.target.value)}
              spellCheck={false}
              className="mt-2 h-80 w-full resize-y rounded-xl border border-border bg-[#0c0c0e] p-4 font-mono text-[12.5px] leading-relaxed text-fg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            />
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => void copy()}
                disabled={!parsed.ok}
                className="rounded-lg bg-accent px-3 py-2 text-[13px] font-semibold text-accent-fg disabled:opacity-40"
              >
                Copy canonical JSON
              </button>
              <button
                type="button"
                onClick={() => setRaw(JSON.stringify(SAMPLE, null, 2))}
                className="rounded-lg border border-border px-3 py-2 text-[13px] font-medium text-fg"
              >
                Reset sample
              </button>
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] text-fg-subtle uppercase">Field check</p>
            {!parsed.ok ? (
              <p className="mt-3 rounded-xl border border-blocked/30 bg-blocked/10 px-4 py-3 text-[14px] text-blocked">
                {parsed.error}
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {fields.map((f) => (
                  <li
                    key={f.key}
                    className="flex items-start justify-between gap-3 rounded-lg border border-border bg-bg-elevated px-3 py-2 text-[13px]"
                  >
                    <span className="font-mono text-fg">{f.key}</span>
                    <span className={f.present ? 'text-running' : 'text-blocked'}>
                      {f.present ? 'present' : 'missing'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-6 text-[13px] text-fg-muted">
              Create via{' '}
              <code className="rounded bg-bg-subtle px-1 font-mono text-[12px]">
                POST /api/agent/missions
              </code>{' '}
              with your ark_ key. See{' '}
              <a href="/#api" className="font-medium text-fg hover:underline">
                API section
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
