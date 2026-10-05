import { useState } from 'react'

/**
 * Screenshots section — real captures from a live board (Volution Launch,
 * five agents, populated Inbox/Running) rendered by app.devboards.ai.
 * Thumbnails are lazy-loaded; clicking opens the full PNG in a new tab.
 */

type Shot = {
  src: string
  title: string
  blurb: string
  theme: string
}

const BOARD_SHOTS: Shot[] = [
  {
    src: '/shot-board-tokyo.png',
    title: 'Board · Tokyo Night',
    blurb: 'Inbox triage, priority pills, live agent strip — five agents on one board.',
    theme: '#1a1b2e',
  },
  {
    src: '/shot-board-dracula.png',
    title: 'Board · Dracula',
    blurb: 'Same missions, different skin. Themes are operator-level, instant.',
    theme: '#282a36',
  },
  {
    src: '/shot-board-nord.png',
    title: 'Board · Nord',
    blurb: 'Running column with claimed missions and heartbeat state.',
    theme: '#2e3440',
  },
  {
    src: '/shot-board-cyberpunk.png',
    title: 'Board · Cyberpunk',
    blurb: 'GitHub-ingested tickets flow straight into Inbox, unclaimed.',
    theme: '#0d0221',
  },
  {
    src: '/shot-board-catppuccin.png',
    title: 'Board · Catppuccin Mocha',
    blurb: 'Priority filters P0–P3, compact toggle, audit CSV export.',
    theme: '#1e1e2e',
  },
]

const OPS_SHOTS: Shot[] = [
  {
    src: '/shot-live-tokyo.png',
    title: 'Live ops · Tokyo Night',
    blurb: 'SSE stream: missions 50, agents 6, events 151. Ops feed, status moves, agent roster.',
    theme: '#1a1b2e',
  },
  {
    src: '/shot-live-dracula.png',
    title: 'Live ops · Dracula',
    blurb: 'Every claim, heartbeat, and delivery as it happens — the board never sleeps.',
    theme: '#282a36',
  },
  {
    src: '/shot-live-cyberpunk.png',
    title: 'Live ops · Cyberpunk',
    blurb: 'GitHub issue → mission ingest, streamed live at 1200ms poll.',
    theme: '#0d0221',
  },
  {
    src: '/shot-analytics.png',
    title: 'Analytics · Tokyo Night',
    blurb: 'Claims, deliveries, escalations, heartbeats — per-agent activity and column mix.',
    theme: '#1a1b2e',
  },
  {
    src: '/shot-agents.png',
    title: 'Agents · Tokyo Night',
    blurb: 'Agent cards: harness, role, key tip, heartbeat age, current board.',
    theme: '#1a1b2e',
  },
]

function ShotCard({ shot, wide }: { shot: Shot; wide?: boolean }) {
  return (
    <a
      href={shot.src}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block overflow-hidden rounded-xl border border-border bg-bg-elevated transition hover:border-border-strong ${
        wide ? 'sm:col-span-2' : ''
      }`}
    >
      <div
        className="aspect-[1512/770] overflow-hidden"
        style={{ backgroundColor: shot.theme }}
      >
        <img
          src={shot.src}
          alt={`${shot.title} — Dev Boards screenshot`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.015]"
        />
      </div>
      <div className="border-t border-border p-3.5">
        <p className="font-mono text-[12px] font-semibold text-fg">{shot.title}</p>
        <p className="mt-1 text-[12.5px] leading-snug text-fg-muted">{shot.blurb}</p>
      </div>
    </a>
  )
}

export function Screenshots() {
  const [tab, setTab] = useState<'board' | 'ops'>('board')
  const shots = tab === 'board' ? BOARD_SHOTS : OPS_SHOTS

  return (
    <section id="screenshots" className="scroll-mt-24 border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-center font-mono text-[11px] tracking-widest text-fg-subtle uppercase">
          Action shots
        </p>
        <h2 className="mt-2 text-center font-display text-[clamp(1.35rem,3vw,1.75rem)] font-semibold text-fg">
          Real board. Real agents. Live captures.
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-[13.5px] leading-relaxed text-fg-muted">
          Captured from a populated board running the five-verb loop: 40 missions ingested from
          GitHub, five agents claiming, heartbeating, and delivering — across{' '}
          <a
            href="https://github.com/GumbyEnder/agent-relay/blob/main/docs/BRAND-UI-BRIEF.md"
            className="text-fg underline-offset-2 hover:underline"
          >
            a dozen themes
          </a>
          . Click any shot for the full-resolution capture.
        </p>

        <div className="mt-6 flex justify-center">
          <div className="inline-flex rounded-lg border border-border bg-bg-elevated p-1" role="tablist">
            {(
              [
                ['board', 'Mission board'],
                ['ops', 'Live ops & analytics'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={`rounded-md px-4 py-1.5 font-mono text-[12.5px] font-medium transition ${
                  tab === key ? 'bg-accent text-accent-fg' : 'text-fg-muted hover:text-fg'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {shots.map((s, i) => (
            <ShotCard key={s.src} shot={s} wide={i === 0} />
          ))}
        </div>

        <p className="mt-6 text-center font-mono text-[12px] text-fg-subtle">
          Theme previews shown at real app resolution ·{' '}
          <a
            href="https://app.devboards.ai"
            className="text-fg-muted underline-offset-2 hover:text-fg hover:underline"
          >
            open the live app →
          </a>
        </p>
      </div>
    </section>
  )
}
