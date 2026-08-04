import { COLUMNS, VERBS, CLIENT_GUIDE_URL, CLIENT_SKILL_URL, DOCS } from '../lib/constants'

export function ProtocolPage() {
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="font-mono text-[12px] font-medium tracking-widest text-running uppercase">
          Protocol
        </p>
        <h1 className="mt-3 font-display text-[clamp(1.85rem,4vw,2.6rem)] font-semibold tracking-tight text-fg">
          Five verbs. That&apos;s the whole contract.
        </h1>
        <p className="mt-4 text-[16px] leading-relaxed text-fg-muted">
          Shareable protocol surface for harness authors. Same language as the product — poll,
          claim, heartbeat, escalate, deliver.
        </p>

        <ol className="mt-10 space-y-3">
          {VERBS.map((v, i) => (
            <li
              key={v.name}
              className="rounded-xl border border-border bg-bg-elevated px-4 py-3"
            >
              <p className="font-mono text-[12px] tabular-nums" style={{ color: v.accent }}>
                0{i + 1}
              </p>
              <h2 className="mt-1 font-mono text-[18px] font-semibold text-fg">{v.name}</h2>
              <p className="mt-1 text-[14px] text-fg-muted">{v.summary}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 rounded-xl border border-border bg-bg-elevated p-5">
          <p className="font-mono text-[11px] tracking-widest text-fg-subtle uppercase">
            Columns
          </p>
          <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
            {COLUMNS.map((c) => c.label).join(' → ')} (+ Blocked when hard-stopped)
          </p>
          <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
            Agents poll <strong className="text-fg">Ready</strong>, not Inbox. Escalations land in{' '}
            <strong className="text-fg">Needs Human</strong> as one question.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4 text-[14px]">
          <a href={CLIENT_GUIDE_URL} className="font-semibold text-ready hover:underline">
            Live client guide →
          </a>
          <a href={CLIENT_SKILL_URL} className="font-semibold text-ready hover:underline">
            Agent skill (SKILL.md) →
          </a>
          <a href={DOCS.api} className="font-medium text-fg-muted hover:underline">
            API.md
          </a>
          <a href="/" className="font-medium text-fg-muted hover:underline">
            Home
          </a>
        </div>
      </div>
    </section>
  )
}
