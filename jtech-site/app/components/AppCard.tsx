import Image from "next/image";
import type { AppEntry, AppStatus } from "../apps";

const STATUS_STYLE: Record<AppStatus, string> = {
  Available: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 ring-emerald-500/25",
  "Coming soon": "bg-accent/10 text-accent ring-accent/25",
  "In development": "bg-amber-500/12 text-amber-700 dark:text-amber-300 ring-amber-500/25",
};

export function AppIcon({ app, size = 64 }: { app: AppEntry; size?: number }) {
  const style = { width: size, height: size, borderRadius: size * 0.225 };
  if (app.icon) {
    return (
      <Image
        src={app.icon}
        alt={`${app.name} icon`}
        width={size}
        height={size}
        style={style}
        className="shrink-0 shadow-md ring-1 shadow-black/10 ring-black/5"
      />
    );
  }
  const [from, to] = app.monogram ?? ["#3b5bfd", "#06b6d4"];
  return (
    <span
      aria-hidden="true"
      style={{ ...style, background: `linear-gradient(135deg, ${from}, ${to})`, fontSize: size * 0.42 }}
      className="flex shrink-0 items-center justify-center font-bold text-white shadow-md shadow-black/10"
    >
      {app.name[0]}
    </span>
  );
}

export default function AppCard({ app }: { app: AppEntry }) {
  return (
    <article className="group flex flex-col rounded-3xl border border-line bg-surface p-7 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5">
      <div className="mb-5 flex items-start justify-between gap-4">
        <AppIcon app={app} />
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap ring-1 ring-inset ${STATUS_STYLE[app.status]}`}
        >
          {app.status}
        </span>
      </div>

      <h3 className="text-xl font-bold tracking-tight">{app.name}</h3>
      <p className="mt-1 text-sm font-medium text-accent">{app.tagline}</p>
      <p className="mt-4 text-[15px] leading-relaxed text-muted">{app.description}</p>

      {app.ai && (
        <div className="mt-5 rounded-2xl bg-foreground/[0.035] p-4">
          <p className="mb-1 flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-foreground/70 uppercase">
            <SparkIcon /> AI inside
          </p>
          <p className="text-sm leading-relaxed text-muted">{app.ai}</p>
        </div>
      )}

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
        {app.platforms.map((p) => (
          <span
            key={p}
            className="rounded-md border border-line px-2 py-0.5 font-mono text-xs text-muted"
          >
            {p}
          </span>
        ))}
        {app.link && (
          <a
            href={app.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-foreground hover:text-accent"
          >
            {app.link.label}
            <span aria-hidden="true" className="transition group-hover:translate-x-0.5">
              ↗
            </span>
          </a>
        )}
      </div>
    </article>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3 w-3 text-accent" fill="currentColor" aria-hidden="true">
      <path d="M8 0c.4 3.9 2.1 5.6 6 6-3.9.4-5.6 2.1-6 6-.4-3.9-2.1-5.6-6-6 3.9-.4 5.6-2.1 6-6Z" />
      <path d="M13.5 10.5c.2 1.6.9 2.3 2.5 2.5-1.6.2-2.3.9-2.5 2.5-.2-1.6-.9-2.3-2.5-2.5 1.6-.2 2.3-.9 2.5-2.5Z" />
    </svg>
  );
}
