import { useEffect, useId, useRef, useState } from 'react'
import { APP_LOGIN, APP_REGISTER, NAV } from '../lib/constants'
import { shouldCloseOnKey, trapFocusTarget } from '../lib/mobileMenu'
import { Logo } from './Logo'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const wasOpen = useRef(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Focus first item when opening; restore toggle when closing.
  useEffect(() => {
    if (open) {
      wasOpen.current = true
      const panel = panelRef.current
      const first = panel?.querySelector<HTMLElement>('a[href], button:not([disabled])')
      first?.focus()
      return
    }
    if (wasOpen.current) {
      wasOpen.current = false
      toggleRef.current?.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (shouldCloseOnKey(e.key)) {
        e.preventDefault()
        setOpen(false)
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return
      const target = trapFocusTarget(panelRef.current, document.activeElement, e.shiftKey)
      if (target) {
        e.preventDefault()
        target.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? 'border-b border-border bg-bg/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-1.5 text-[14px] font-medium text-fg-muted transition-colors hover:bg-bg-hover hover:text-fg"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={APP_LOGIN}
            className="rounded-md px-3 py-1.5 text-[14px] font-medium text-fg-muted transition-colors hover:text-fg"
          >
            Sign in
          </a>
          <a
            href={APP_REGISTER}
            className="inline-flex h-9 items-center rounded-lg bg-accent px-3.5 text-[14px] font-semibold text-accent-fg transition hover:opacity-90"
          >
            Open app
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg-elevated text-fg md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
            {open ? (
              <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            ) : (
              <path d="M3 5h12M3 9h12M3 13h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div
          ref={panelRef}
          id={menuId}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="border-t border-border bg-bg/95 px-5 py-4 backdrop-blur-xl md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-fg-muted hover:bg-bg-hover hover:text-fg"
                onClick={close}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
            <a
              href={APP_LOGIN}
              className="rounded-lg border border-border px-3 py-2.5 text-center text-[15px] font-medium text-fg"
              onClick={close}
            >
              Sign in
            </a>
            <a
              href={APP_REGISTER}
              className="rounded-lg bg-accent px-3 py-2.5 text-center text-[15px] font-semibold text-accent-fg"
              onClick={close}
            >
              Open app
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
