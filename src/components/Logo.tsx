export function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="/" className={`group inline-flex items-center gap-2.5 ${className}`}>
      <span
        aria-hidden
        className="relative grid h-8 w-8 place-items-center overflow-hidden rounded-[9px] border border-border-strong bg-bg-elevated"
      >
        <span className="absolute inset-0 opacity-80">
          <span className="absolute left-[7px] top-[8px] h-4 w-[5px] rounded-[1.5px] bg-ready" />
          <span className="absolute left-[13.5px] top-[11px] h-[13px] w-[5px] rounded-[1.5px] bg-running" />
          <span className="absolute left-[20px] top-[14px] h-2.5 w-[5px] rounded-[1.5px] bg-human" />
        </span>
      </span>
      <span className="font-display text-[17px] font-semibold tracking-tight text-fg">
        Dev Boards
      </span>
    </a>
  )
}
