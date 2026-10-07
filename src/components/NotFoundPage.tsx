import { APP_URL } from '../lib/constants'

export function NotFoundPage() {
  return (
    <section className="border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="font-mono text-[13px] font-medium tracking-widest text-fg-subtle uppercase">
          404
        </p>
        <h1 className="mt-3 font-display text-[clamp(1.85rem,4vw,2.6rem)] font-semibold tracking-tight text-fg">
          This mission does not exist
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[15.5px] leading-relaxed text-fg-muted">
          The page you asked for is not on devboards.ai. It may have moved — or never shipped.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="/"
            className="inline-flex h-11 items-center rounded-xl bg-accent px-6 text-[14.5px] font-semibold text-accent-fg transition hover:opacity-90"
          >
            Back to home
          </a>
          <a
            href={APP_URL}
            className="inline-flex h-11 items-center rounded-xl border border-border-strong bg-bg-elevated px-5 text-[14px] font-semibold text-fg transition hover:bg-bg-hover"
          >
            Open app
          </a>
        </div>
      </div>
    </section>
  )
}
