/** The J mark in brushed silver: a multi-stop metallic gradient. */
export function LogoMark({ className = "h-[26px] w-[26px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="jtech-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#a9a9a9" />
          <stop offset="0.55" stopColor="#e9e9e9" />
          <stop offset="1" stopColor="#6c6c6c" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="62" height="62" rx="15" fill="#0b0b0b" stroke="url(#jtech-metal)" strokeWidth="2" />
      <path
        d="M38 16v22a10 10 0 0 1-17.3 6.8"
        fill="none"
        stroke="url(#jtech-metal)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="46" cy="18" r="3.5" fill="#fff" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5 text-[16px] leading-none tracking-[-0.03em]">
      <LogoMark />
      <span>
        <span className="font-semibold">JTECH</span>
        <span className="font-normal text-white/60"> Digital</span>
      </span>
    </span>
  );
}
