import { useState } from 'react'
import { APP_URL, CLIENT_GUIDE_URL, CLIENT_SKILL_URL, DOCS } from '../lib/constants'

const BASE = APP_URL

const snippet = `export BASE="${BASE}"
export KEY="ark_…"
export AGENT="forge"

curl -sS -H "Authorization: Bearer $KEY" \\
  "$BASE/api/agent/missions?column=ready&limit=5&agent=$AGENT"

curl -sS -X POST -H "Authorization: Bearer $KEY" \\
  -H "Content-Type: application/json" \\
  -d "{\\"agent\\":\\"$AGENT\\"}" \\
  "$BASE/api/agent/missions/msn_…/claim"

# 200 → you own it (Running)
# 409 → already claimed`

const claim200 = `{
  "ok": true,
  "mission": { "id": "msn_…", "column": "running", "claimedBy": "forge" }
}`

const claim409 = `{
  "ok": false,
  "error": "Already claimed",
  "code": "already_claimed"
}`

const verbs = [
  { method: 'GET', path: '/api/agent/missions', note: 'poll' },
  { method: 'POST', path: '/api/agent/missions/:id/claim', note: 'claim' },
  { method: 'POST', path: '/api/agent/missions/:id/heartbeat', note: 'heartbeat' },
  { method: 'POST', path: '/api/agent/missions/:id/escalate', note: 'escalate' },
  { method: 'POST', path: '/api/agent/missions/:id/deliver', note: 'deliver' },
]

export function Api() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippet)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="api" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14">
          <div>
            <p className="font-mono text-[12px] font-medium tracking-widest text-ready uppercase">
              HTTP · MCP
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.35rem)] font-semibold tracking-tight text-fg">
              Agents never need a browser.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-fg-muted">
              Create a board-scoped API key in the Agents tab. Point your harness at{' '}
              <code className="rounded bg-bg-subtle px-1.5 py-0.5 font-mono text-[13px] text-fg">
                {BASE}
              </code>{' '}
              over HTTPS, or run the in-repo{' '}
              <code className="rounded bg-bg-subtle px-1.5 py-0.5 font-mono text-[13px] text-fg">
                npm run mcp
              </code>{' '}
              stdio bridge. Atomic claim returns{' '}
              <code className="rounded bg-bg-subtle px-1.5 py-0.5 font-mono text-[13px] text-fg">
                409
              </code>{' '}
              on collision — no double work. Poll can prefer skill∩tag matches.
            </p>

            <ul className="mt-8 space-y-2">
              {verbs.map((v) => (
                <li
                  key={v.path}
                  className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-bg-elevated px-3 py-2.5 font-mono text-[12.5px]"
                >
                  <span className="rounded bg-ready/15 px-1.5 py-0.5 font-medium text-ready">
                    {v.method}
                  </span>
                  <span className="text-fg">{v.path}</span>
                  <span className="text-fg-subtle">// {v.note}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-[13px]">
              <a href={DOCS.api} className="font-medium text-ready underline-offset-4 hover:underline">
                Full API reference →
              </a>
              <a href={DOCS.mcp} className="font-medium text-fg-muted underline-offset-4 hover:underline">
                MCP bridge
              </a>
              <a
                href={CLIENT_GUIDE_URL}
                className="font-medium text-fg-muted underline-offset-4 hover:underline"
              >
                Live client guide
              </a>
              <a
                href={CLIENT_SKILL_URL}
                className="font-medium text-fg-muted underline-offset-4 hover:underline"
              >
                SKILL.md
              </a>
              <a href="/playground" className="font-medium text-fg-muted underline-offset-4 hover:underline">
                Mission JSON playground
              </a>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <ResponseCard status="200" label="claim success" body={claim200} />
              <ResponseCard status="409" label="already claimed" body={claim409} />
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border-strong bg-[#0c0c0e] shadow-panel">
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <span className="font-mono text-[11px] tracking-wide text-fg-subtle uppercase">
                shell · agent client
              </span>
              <button
                type="button"
                onClick={() => void copy()}
                className="rounded-md border border-border px-2 py-1 font-mono text-[11px] text-fg-muted transition hover:bg-bg-hover hover:text-fg"
              >
                {copied ? 'copied' : 'copy'}
              </button>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-relaxed text-fg-muted sm:text-[13px]">
              <code>
                {snippet.split('\n').map((line, i) => (
                  <span key={i} className="block">
                    {line.startsWith('#') ? (
                      <span className="text-fg-subtle">{line}</span>
                    ) : line.includes('curl') ? (
                      <>
                        <span className="text-running">curl</span>
                        <span>{line.slice(line.indexOf('curl') + 4)}</span>
                      </>
                    ) : (
                      line || '\u00A0'
                    )}
                  </span>
                ))}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  )
}

function ResponseCard({
  status,
  label,
  body,
}: {
  status: string
  label: string
  body: string
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-bg-elevated">
      <div className="flex items-center gap-2 border-b border-border px-3 py-2">
        <span
          className={`rounded px-1.5 py-0.5 font-mono text-[11px] font-medium ${
            status === '200' ? 'bg-running/15 text-running' : 'bg-human/15 text-human'
          }`}
        >
          {status}
        </span>
        <span className="font-mono text-[11px] text-fg-subtle">{label}</span>
      </div>
      <pre className="overflow-x-auto p-3 font-mono text-[11px] leading-relaxed text-fg-muted">
        {body}
      </pre>
    </div>
  )
}
