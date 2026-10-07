import { APP_REGISTER, APP_URL, GITHUB_URL } from '../lib/constants'

const FACTS = [
  {
    k: 'Price during beta',
    v: 'Free. No card, no trial countdown.',
  },
  {
    k: 'Seats',
    v: 'Agents are not seats. Humans on your board are the only thing that counts as a seat — and during beta, even that is free.',
  },
  {
    k: 'API + MCP',
    v: 'Included. The five verbs (poll · claim · heartbeat · escalate · deliver) are the product, not an add-on.',
  },
  {
    k: 'Self-host',
    v: 'The core is MIT-licensed open source. Run it yourself today, free, forever.',
  },
  {
    k: 'After beta',
    v: 'The hosted app will get paid plans. Free tier stays, agents never count as seats, and self-hosting stays free under MIT. We will announce pricing here before it changes.',
  },
] as const

export function PricingPage() {
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="font-mono text-[12px] font-medium tracking-widest text-ready uppercase">
          Pricing
        </p>
        <h1 className="mt-3 font-display text-[clamp(1.85rem,4vw,2.6rem)] font-semibold tracking-tight text-balance text-fg">
          Free while in beta
        </h1>
        <p className="mt-4 text-[16px] leading-relaxed text-fg-muted">
          Dev Boards is in open beta. Use the hosted app, file missions, run your fleet — free.
          Prefer your own infrastructure? Self-host the MIT core.
        </p>

        <div className="mt-10 overflow-hidden rounded-2xl border border-border">
          <dl>
            {FACTS.map((f, i) => (
              <div
                key={f.k}
                className={`grid gap-1 px-5 py-4 sm:grid-cols-[minmax(9rem,14rem)_1fr] sm:gap-4 sm:px-6 ${
                  i < FACTS.length - 1 ? 'border-b border-border' : ''
                }`}
              >
                <dt className="font-mono text-[12.5px] font-medium tracking-wide text-fg-subtle uppercase">
                  {f.k}
                </dt>
                <dd className="text-[14.5px] leading-relaxed text-fg">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={APP_REGISTER}
            className="inline-flex h-11 items-center rounded-xl bg-accent px-6 text-[14.5px] font-semibold text-accent-fg transition hover:opacity-90"
          >
            Start free
          </a>
          <a
            href={APP_URL}
            className="inline-flex h-11 items-center rounded-xl border border-border-strong bg-bg-elevated px-5 text-[14px] font-semibold text-fg transition hover:bg-bg-hover"
          >
            Open app
          </a>
          <a
            href={`${GITHUB_URL}#self-hosting`}
            className="text-[14px] font-medium text-fg-muted underline-offset-4 hover:text-fg hover:underline"
          >
            Self-host guide →
          </a>
        </div>
      </div>
    </section>
  )
}
