import { DOCS, GITHUB_URL, SHIPPED_NOW } from '../lib/constants'

/** Product capabilities that are live today — keeps homepage honest vs the app. */
export function Shipped() {
  return (
    <section id="product" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[12px] font-medium tracking-widest text-running uppercase">
            Shipping now
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.35rem)] font-semibold tracking-tight text-fg">
            More than five HTTP verbs — still the same small contract.
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-fg-muted">
            Everything below is live on{' '}
            <a href="https://app.devboards.ai" className="text-fg underline-offset-2 hover:underline">
              app.devboards.ai
            </a>{' '}
            and/or in the open-source repo. No vaporware labels.
          </p>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SHIPPED_NOW.map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-border bg-bg-elevated p-5 sm:p-6"
            >
              <h3 className="font-display text-[16px] font-semibold text-fg">{item.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-fg-muted">{item.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
          <a href={DOCS.mcp} className="font-medium text-ready underline-offset-4 hover:underline">
            MCP docs →
          </a>
          <a
            href={DOCS.selfHost}
            className="font-medium text-fg-muted underline-offset-4 hover:underline"
          >
            Self-host
          </a>
          <a
            href={DOCS.release}
            className="font-medium text-fg-muted underline-offset-4 hover:underline"
          >
            v0.3.0 release
          </a>
          <a href={GITHUB_URL} className="font-medium text-fg-muted underline-offset-4 hover:underline">
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
