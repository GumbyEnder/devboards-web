import { COMPARE_INTRO, COMPARE_ROWS } from '../content/compare'
import { APP_REGISTER } from '../lib/constants'

export function ComparePage() {
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="font-mono text-[12px] font-medium tracking-widest text-ready uppercase">
          Compare
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-[clamp(1.85rem,4vw,2.6rem)] font-semibold tracking-tight text-balance text-fg">
          {COMPARE_INTRO.title}
        </h1>
        <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-fg-muted">{COMPARE_INTRO.lede}</p>

        <div className="mt-12 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[720px] border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-border bg-bg-panel/80">
                <th scope="col" className="px-4 py-3 font-mono text-[11px] font-medium tracking-wider text-fg-subtle uppercase">
                  Dimension
                </th>
                <th scope="col" className="px-4 py-3 font-mono text-[11px] font-medium tracking-wider text-fg-subtle uppercase">
                  Linear + agents
                </th>
                <th scope="col" className="px-4 py-3 font-mono text-[11px] font-medium tracking-wider text-fg-subtle uppercase">
                  Slack ops
                </th>
                <th scope="col" className="px-4 py-3 font-mono text-[11px] font-medium tracking-wider text-running uppercase">
                  Dev Boards
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row, i) => (
                <tr
                  key={row.dimension}
                  className={i < COMPARE_ROWS.length - 1 ? 'border-b border-border' : ''}
                >
                  <th scope="row" className="px-4 py-3.5 align-top font-medium text-fg">
                    {row.dimension}
                  </th>
                  <td className="px-4 py-3.5 align-top text-fg-muted">{row.linearAgents}</td>
                  <td className="px-4 py-3.5 align-top text-fg-muted">{row.slackOps}</td>
                  <td className="px-4 py-3.5 align-top font-medium text-fg">{row.devBoards}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-8 max-w-3xl text-[14.5px] leading-relaxed text-fg-muted">
          Linear and Slack are strong at what they were built for. Dev Boards exists when the
          bottleneck is <strong className="font-medium text-fg">agent fleet coordination</strong>{' '}
          — atomic claim, heartbeats, scarce human calls — not sprint theater or chat scrollback.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={APP_REGISTER}
            className="inline-flex h-11 items-center rounded-xl bg-accent px-6 text-[15px] font-semibold text-accent-fg transition hover:opacity-90"
          >
            Start free
          </a>
          <a href="/#product" className="text-[14px] font-medium text-fg-muted hover:text-fg">
            Why it exists →
          </a>
          <a href="/" className="text-[14px] font-medium text-fg-muted hover:text-fg">
            Home
          </a>
        </div>
      </div>
    </section>
  )
}
