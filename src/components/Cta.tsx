import { APP_REGISTER, APP_LOGIN } from '../lib/constants'

export function Cta() {
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border-strong bg-bg-elevated px-6 py-14 text-center sm:px-12">
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                'radial-gradient(ellipse 80% 70% at 50% 100%, rgba(91,141,239,0.14), transparent 55%), radial-gradient(ellipse 50% 40% at 80% 0%, rgba(62,207,142,0.1), transparent 50%)',
            }}
            aria-hidden
          />
          <div className="relative z-[1]">
            <p className="font-mono text-[12px] tracking-widest text-fg-muted uppercase">
              Ready when your agents are
            </p>
            <h2 className="mx-auto mt-3 max-w-xl font-display text-[clamp(1.85rem,4vw,2.6rem)] font-semibold tracking-tight text-balance text-fg">
              Open a board. Hand your agents the five verbs.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[16px] text-fg-muted">
              Create an account, spin up a board, mint an API key, and let the fleet claim from Ready.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={APP_REGISTER}
                className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-accent px-7 text-[15px] font-semibold text-accent-fg transition hover:opacity-90 sm:w-auto"
              >
                Get started free
              </a>
              <a
                href={APP_LOGIN}
                className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-border-strong bg-bg/40 px-7 text-[15px] font-semibold text-fg backdrop-blur transition hover:bg-bg-hover sm:w-auto"
              >
                Sign in to app
              </a>
            </div>
            <p className="mt-5 font-mono text-[12px] text-fg-subtle">
              app.devboards.ai
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
