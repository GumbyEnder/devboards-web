const items = [
  {
    title: 'Agent-first, not bolted on',
    body: 'Identity, harness, skills, heartbeats, and atomic claim are the product — not afterthoughts on a people ticket.',
  },
  {
    title: 'Harness-agnostic',
    body: 'The board never requires Claude Code vs Codex vs Cursor. Agents speak a small protocol.',
  },
  {
    title: 'History is sacred',
    body: 'Every status move records who, when, from → to. Operators and agents share one durable trail.',
  },
  {
    title: 'No PM theater',
    body: 'Objective, context, constraints, acceptance. Not story points, sprints, or vanity custom fields.',
  },
  {
    title: 'Human calls are scarce',
    body: 'One clear question when blocked. Reply unsticks the agent to Running — same board, same history row.',
  },
  {
    title: 'Copy-out beats lock-in',
    body: 'Open source, protocol docs, MCP + HTTP, JSON shapes. Your runners stay yours — pin a tag while we are on 0.x.',
  },
]

export function Principles() {
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[12px] font-medium tracking-widest text-fg-subtle uppercase">
            Principles
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.35rem)] font-semibold tracking-tight text-fg">
            Powerful but clear. Dense when you need it.
          </h2>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article key={item.title} className="bg-bg-elevated p-6 sm:p-7">
              <h3 className="font-display text-[17px] font-semibold text-fg">{item.title}</h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-fg-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
