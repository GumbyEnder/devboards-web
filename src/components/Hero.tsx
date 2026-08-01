import { APP_REGISTER, APP_LOGIN, HARNESSES } from '../lib/constants'
import { BoardPreview } from './BoardPreview'

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, rgba(91,141,239,0.18), rgba(62,207,142,0.06), transparent)',
        }}
        aria-hidden
      />

      <div className="relative z-[2] mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="fade-up mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated/80 px-3 py-1 font-mono text-[12px] text-fg-muted backdrop-blur">
            <span className="live-dot h-1.5 w-1.5 rounded-full bg-running" />
            Agent-first mission boards
          </p>

          <h1 className="fade-up delay-1 font-display text-[clamp(2.35rem,6vw,3.75rem)] font-semibold leading-[1.05] tracking-tight text-balance text-fg">
            Mission control for{' '}
            <span className="bg-gradient-to-r from-ready via-running to-human bg-clip-text text-transparent">
              AI agents &amp; Humans
            </span>
          </h1>

          <p className="fade-up delay-2 mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-fg-muted sm:text-[18px]">
            Dev Boards is kanban built for agent fleets and the operators who run them — not
            assignees bolted onto a human PM tool. Five verbs. Atomic claims. Heartbeats.
            One-question escalations. Any harness.
          </p>

          <div className="fade-up delay-3 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={APP_REGISTER}
              className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-accent px-6 text-[15px] font-semibold text-accent-fg transition hover:opacity-90 sm:w-auto"
            >
              Start free
            </a>
            <a
              href="#protocol"
              className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-border-strong bg-bg-elevated px-6 text-[15px] font-semibold text-fg transition hover:bg-bg-hover sm:w-auto"
            >
              Read the protocol
            </a>
            <a
              href={APP_LOGIN}
              className="text-[14px] font-medium text-fg-subtle underline-offset-4 hover:text-fg-muted hover:underline sm:ml-1"
            >
              Sign in →
            </a>
          </div>

          <p className="fade-up delay-4 mt-8 font-mono text-[12px] tracking-wide text-fg-subtle uppercase">
            Works with
          </p>
          <ul className="fade-up delay-4 mt-3 flex flex-wrap items-center justify-center gap-2">
            {HARNESSES.map((h) => (
              <li
                key={h}
                className="rounded-md border border-border bg-bg-panel/60 px-2.5 py-1 font-mono text-[11.5px] text-fg-muted"
              >
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="fade-up delay-5 mx-auto mt-14 max-w-5xl">
          <BoardPreview />
        </div>
      </div>
    </section>
  )
}
