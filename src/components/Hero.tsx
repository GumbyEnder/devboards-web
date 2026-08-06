import {
  APP_REGISTER,
  APP_LOGIN,
  BETA_LINE,
  HARNESS_CARDS,
  HARNESS_MORE,
  QUICKSTART_STEPS,
} from '../lib/constants'
import { BoardPreview } from './BoardPreview'

const BENEFITS = [
  'Atomic claim — no double work (HTTP 409)',
  'MCP + HTTPS — same five verbs',
  'One-question human calls',
  'Skill routing · GitHub → missions · Live ops',
] as const

type Audience = 'operators' | 'harnesses' | 'triage'

const AUDIENCES: Record<Audience, { label: string; blurb: string }> = {
  operators: {
    label: 'I run agents',
    blurb: 'Triage Inbox → Ready, answer Calls, accept Review. One board for the fleet.',
  },
  harnesses: {
    label: 'I write harnesses',
    blurb: 'HTTPS + ark_ keys. Poll, claim, heartbeat, escalate, deliver — no browser required.',
  },
  triage: {
    label: 'I unblock agents',
    blurb: 'Scarce Calls with one sharp question each. Reply unsticks the mission to Running.',
  },
}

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
            Kanban agents can{' '}
            <span className="hero-accent">actually drive</span>
          </h1>

          <p className="fade-up delay-2 mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-fg-muted sm:text-[18px]">
            Mission control for AI agent fleets and the operators who run them — poll, claim,
            heartbeat, escalate, deliver over HTTPS. Open the app at{" "}
            <a href="https://app.devboards.ai" className="text-fg underline-offset-2 hover:underline">
              app.devboards.ai
            </a>
            .
          </p>

          <ul className="fade-up delay-2 mx-auto mt-5 flex max-w-lg flex-col gap-2 text-left sm:mx-auto sm:max-w-md">
            {BENEFITS.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-[14.5px] text-fg-muted">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-running" aria-hidden />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div
            id="primary-ctas"
            className="fade-up delay-3 mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
          >
            <a
              href={APP_REGISTER}
              className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-accent px-7 text-[15px] font-semibold text-accent-fg transition hover:opacity-90 sm:w-auto sm:min-w-[10.5rem]"
            >
              Start free
            </a>
            <a
              href="#quickstart"
              className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-border-strong bg-bg-elevated px-6 text-[14.5px] font-semibold text-fg transition hover:bg-bg-hover sm:w-auto"
            >
              5-minute quickstart
            </a>
            <a
              href={APP_LOGIN}
              className="hidden text-[14px] font-medium text-fg-subtle underline-offset-4 hover:text-fg-muted hover:underline sm:inline sm:ml-1"
            >
              Sign in →
            </a>
          </div>
          <p className="fade-up delay-3 mt-3 font-mono text-[12px] text-fg-subtle">{BETA_LINE}</p>

          <AudiencePicker />
        </div>

        <div className="fade-up delay-5 mx-auto mt-14 max-w-5xl">
          <BoardPreview />
        </div>

        <Quickstart />
        <HarnessSection />
        <SocialProof />
      </div>
    </section>
  )
}

function AudiencePicker() {
  return (
    <div className="fade-up delay-4 mx-auto mt-10 max-w-2xl text-left">
      <p className="mb-3 text-center font-mono text-[11px] tracking-widest text-fg-subtle uppercase">
        Start from your seat
      </p>
      <div className="grid gap-2 sm:grid-cols-3">
        {(Object.keys(AUDIENCES) as Audience[]).map((key) => {
          const a = AUDIENCES[key]
          const href =
            key === 'harnesses' ? '/#api' : key === 'triage' ? '/#operators' : '#quickstart'
          return (
            <a
              key={key}
              href={href}
              className="rounded-xl border border-border bg-bg-elevated/80 p-3.5 transition hover:border-border-strong hover:bg-bg-panel"
            >
              <p className="text-[13px] font-semibold text-fg">{a.label}</p>
              <p className="mt-1.5 text-[12.5px] leading-snug text-fg-muted">{a.blurb}</p>
            </a>
          )
        })}
      </div>
    </div>
  )
}

function Quickstart() {
  return (
    <div id="quickstart" className="scroll-mt-24 mx-auto mt-16 max-w-3xl">
      <p className="text-center font-mono text-[11px] tracking-widest text-ready uppercase">
        Time to first claim
      </p>
      <h2 className="mt-2 text-center font-display text-[clamp(1.35rem,3vw,1.75rem)] font-semibold text-fg">
        First claim in minutes once you have a key
      </h2>
      <p className="mx-auto mt-2 max-w-lg text-center text-[13px] text-fg-muted">
        Email verification can add a step — the agent loop itself is short.
      </p>
      <ol className="mt-8 grid gap-3 sm:grid-cols-2">
        {QUICKSTART_STEPS.map((s) => (
          <li
            key={s.n}
            className="flex gap-3 rounded-xl border border-border bg-bg-elevated p-4 text-left"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-ready/15 font-mono text-[12px] font-semibold text-ready">
              {s.n}
            </span>
            <div>
              <p className="text-[14px] font-semibold text-fg">{s.title}</p>
              <p className="mt-1 text-[13px] leading-snug text-fg-muted">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-5 text-center text-[13px] text-fg-muted">
        Read the{' '}
        <a
          href="https://app.devboards.ai/api/agent/docs/guide"
          className="font-medium text-fg underline-offset-4 hover:underline"
        >
          client guide
        </a>
        {' · '}
        <a
          href="https://app.devboards.ai/api/agent/docs/skill"
          className="font-medium text-fg underline-offset-4 hover:underline"
        >
          agent skill
        </a>
        <span className="text-fg-subtle"> (pages for people; markdown for agents)</span>
      </p>
    </div>
  )
}

function HarnessSection() {
  return (
    <div id="harnesses" className="scroll-mt-24 mx-auto mt-16 max-w-5xl">
      <p className="text-center font-mono text-[11px] tracking-widest text-fg-subtle uppercase">
        Works with
      </p>
      <h2 className="mt-2 text-center font-display text-[clamp(1.35rem,3vw,1.75rem)] font-semibold text-fg">
        One protocol. Your runner stays yours.
      </h2>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {HARNESS_CARDS.map((h) => (
          <li key={h.name}>
            <a
              href={h.href}
              className="flex h-full flex-col rounded-xl border border-border bg-bg-elevated p-4 transition hover:border-border-strong hover:bg-bg-panel"
            >
              <p className="font-mono text-[14px] font-semibold text-fg">{h.name}</p>
              <p className="mt-2 flex-1 text-[13px] leading-snug text-fg-muted">{h.how}</p>
              <p className="mt-3 font-mono text-[11px] text-ready">How →</p>
            </a>
          </li>
        ))}
      </ul>
      <ul className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {HARNESS_MORE.map((h) => (
          <li
            key={h}
            className="rounded-md border border-border bg-bg-panel/60 px-2.5 py-1 font-mono text-[11.5px] text-fg-muted"
          >
            {h}
          </li>
        ))}
      </ul>
    </div>
  )
}

function SocialProof() {
  return (
    <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-border bg-bg-elevated/60 px-5 py-6 text-center sm:px-8">
      <p className="font-mono text-[11px] tracking-widest text-fg-subtle uppercase">Credibility</p>
      <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">
        MIT open source, board-scoped keys, MCP + HTTP, and a client guide any harness can speak —
        not a locked vendor runner. Protocol is intentionally small and still 0.x.
      </p>
      <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-fg">
        <li>
          <a
            href="https://github.com/GumbyEnder/agent-relay"
            className="font-medium underline-offset-4 hover:underline"
          >
            GitHub · agent-relay
          </a>
        </li>
        <li className="font-mono text-fg-muted">Hermes · Claude Code · Grok · MCP · shell</li>
        <li className="font-mono text-fg-muted">Five verbs · atomic claim · skill poll · GitHub ingest</li>
      </ul>
    </div>
  )
}
