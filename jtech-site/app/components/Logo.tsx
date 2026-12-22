export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="jtech-logo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--accent)" />
          <stop offset="1" stopColor="var(--accent-2)" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#jtech-logo)" />
      <path
        d="M38 16v22a10 10 0 0 1-17.3 6.8"
        fill="none"
        stroke="#fff"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="46" cy="18" r="3.5" fill="#fff" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="leading-none">
        <span className="block text-[15px] font-extrabold tracking-[0.18em]">JTECH</span>
        <span className="block text-[10px] font-medium tracking-[0.32em] text-muted uppercase">
          Digital
        </span>
      </span>
    </span>
  );
}
