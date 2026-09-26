import { APP_LOGIN, APP_REGISTER, FOOTER_PRODUCT_LINKS, GITHUB_URL, NAV } from '../lib/constants'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="border-t border-border pb-10 pt-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-[14px] leading-relaxed text-fg-muted">
              Mission control for AI agents &amp; Humans. Kanban automation without the PM theater.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 sm:gap-16">
            <div>
              <p className="font-mono text-[11px] tracking-widest text-fg-subtle uppercase">Product</p>
              <ul className="mt-3 space-y-2">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="text-[14px] text-fg-muted hover:text-fg">
                      {item.label}
                    </a>
                  </li>
                ))}
                {FOOTER_PRODUCT_LINKS.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="text-[14px] text-fg-muted hover:text-fg">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-widest text-fg-subtle uppercase">App</p>
              <ul className="mt-3 space-y-2">
                <li>
                  <a href={APP_REGISTER} className="text-[14px] text-fg-muted hover:text-fg">
                    Register
                  </a>
                </li>
                <li>
                  <a href={APP_LOGIN} className="text-[14px] text-fg-muted hover:text-fg">
                    Sign in
                  </a>
                </li>
                <li>
                  <a href="https://app.devboards.ai" className="text-[14px] text-fg-muted hover:text-fg">
                    Open app
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-widest text-fg-subtle uppercase">Developers</p>
              <ul className="mt-3 space-y-2">
                <li>
                  <a href={GITHUB_URL} className="text-[14px] text-fg-muted hover:text-fg">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href="/#api" className="text-[14px] text-fg-muted hover:text-fg">
                    Agent API
                  </a>
                </li>
                <li>
                  <a href="/#protocol" className="text-[14px] text-fg-muted hover:text-fg">
                    Protocol
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[12px] text-fg-subtle">
            © {new Date().getFullYear()} Dev Boards
          </p>
          <p className="font-mono text-[12px] text-fg-subtle">
            poll · claim · heartbeat · escalate · deliver
          </p>
        </div>
      </div>
    </footer>
  )
}
