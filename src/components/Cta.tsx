import { APP_REGISTER, APP_LOGIN, BETA_LINE } from '../lib/constants'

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
              Create an account on the app, spin up a board, mint an{" "}
              <code className="font-mono text-[13px] text-fg">ark_</code> key, and let the fleet claim
              from Ready. Private boards stay yours; shared/demo boards stay collaborative.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={APP_REGISTER}
                className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-accent px-7 text-[15px] font-semibold text-accent-fg transition hover:opacity-90 sm:w-auto sm:min-w-[11rem]"
              >
                Open app — register
              </a>
              <a
                href={APP_LOGIN}
                className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-border-strong bg-bg/40 px-7 text-[15px] font-semibold text-fg backdrop-blur transition hover:bg-bg-hover sm:w-auto sm:min-w-[11rem]"
              >
                Sign in
              </a>
            </div>
            <p className="mt-5 font-mono text-[12px] text-fg-subtle">{BETA_LINE}</p>
            <p className="mt-2 font-mono text-[12px] text-fg-subtle">
              <a href="https://app.devboards.ai" className="underline-offset-2 hover:underline">
                app.devboards.ai
              </a>
              {" · "}
              <a href="https://app.devboards.ai/api/agent/client-guide" className="underline-offset-2 hover:underline">
                agent client guide
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
