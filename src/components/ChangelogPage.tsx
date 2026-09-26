import { CHANGELOG } from '../content/changelog'

export function ChangelogPage() {
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="font-mono text-[12px] font-medium tracking-widest text-fg-subtle uppercase">
          Status
        </p>
        <h1 className="mt-3 font-display text-[clamp(1.85rem,4vw,2.6rem)] font-semibold tracking-tight text-fg">
          Changelog
        </h1>
        <p className="mt-4 text-[16px] leading-relaxed text-fg-muted">
          Lightweight ship notes for Dev Boards — marketing and product highlights operators care
          about. Not a full incident status page.
        </p>

        <ol className="mt-12 space-y-0 border-l border-border">
          {CHANGELOG.map((entry) => (
            <li key={`${entry.date}-${entry.title}`} className="relative pb-10 pl-8 last:pb-0">
              <span
                className="absolute top-1.5 left-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-border-strong bg-ready"
                aria-hidden
              />
              <p className="font-mono text-[12px] text-fg-subtle tabular-nums">{entry.date}</p>
              <h2 className="mt-1 font-display text-[18px] font-semibold text-fg">{entry.title}</h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-fg-muted">{entry.body}</p>
              {entry.tags && entry.tags.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {entry.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded bg-bg-subtle px-1.5 py-0.5 font-mono text-[11px] text-fg-subtle"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>

        <p className="mt-12 text-[14px] text-fg-muted">
          <a href="/" className="font-medium text-fg underline-offset-4 hover:underline">
            ← Back to home
          </a>
        </p>
      </div>
    </section>
  )
}
