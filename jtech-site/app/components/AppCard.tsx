import Image from "next/image";
import type { AppEntry, AppStatus } from "../apps";

const STATUS_DOT: Record<AppStatus, string> = {
  Available: "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]",
  "Coming soon": "bg-[rgb(186,208,255)] shadow-[0_0_10px_rgba(186,208,255,0.8)]",
  "In development": "bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.7)]",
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
        className="shrink-0 ring-1 ring-white/10"
      />
    );
  }
  const [from, to] = app.monogram ?? ["#3b3b3b", "#111"];
  return (
    <span
      aria-hidden="true"
      style={{ ...style, background: `linear-gradient(135deg, ${from}, ${to})`, fontSize: size * 0.42 }}
      className="flex shrink-0 items-center justify-center font-semibold text-white ring-1 ring-white/10"
    >
      {app.name[0]}
    </span>
  );
}

export default function AppCard({ app, index }: { app: AppEntry; index: number }) {
  return (
    <article className="panel flex w-full flex-col p-7">
      <div className="mb-6 flex items-start justify-between gap-4">
        <AppIcon app={app} size={60} />
        <span className="label flex items-center gap-2 !text-[10px] !tracking-[0.18em] !text-white/70">
          <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[app.status]}`} />
          {app.status}
        </span>
      </div>

      <p className="label mb-2 !text-[10px]">{String(index + 1).padStart(2, "0")}</p>
      <h3 className="text-[22px] font-medium tracking-[-0.03em]">{app.name}</h3>
      <p className="mt-1 text-[14px] text-white/60">{app.tagline}</p>
      <p className="mt-4 max-w-[46ch] text-[14.5px] leading-relaxed text-white/50">{app.description}</p>

      {app.ai && (
        <div className="mt-5 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
          <p className="label mb-1.5 flex items-center gap-1.5 !text-[10px] !text-white/70">
            <SparkIcon /> AI inside
          </p>
          <p className="text-[13.5px] leading-relaxed text-white/55">{app.ai}</p>
        </div>
      )}

      <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
        {app.platforms.map((p) => (
          <span
            key={p}
            className="rounded-md border border-white/10 px-2 py-0.5 font-mono text-[11px] text-white/50"
          >
            {p}
          </span>
        ))}
      </div>

      {app.links && app.links.length > 0 && (
        <div className="relative z-10 mt-5 flex gap-2 border-t border-white/10 pt-5">
          {app.links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn flex-1 !h-10 !text-[13px] ${
                i === app.links!.length - 1 ? "btn-solid" : "btn-ghost"
              }`}
            >
              {link.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3 w-3 text-white" fill="currentColor" aria-hidden="true">
      <path d="M12 2.6C12.55 2.6 12.88 3.15 13.08 4.7c.62 4.7 1.52 5.6 6.22 6.22 1.55.2 2.1.53 2.1 1.08s-.55.88-2.1 1.08c-4.7.62-5.6 1.52-6.22 6.22-.2 1.55-.53 2.1-1.08 2.1s-.88-.55-1.08-2.1c-.62-4.7-1.52-5.6-6.22-6.22C3.15 12.88 2.6 12.55 2.6 12s.55-.88 2.1-1.08c4.7-.62 5.6-1.52 6.22-6.22C11.12 3.15 11.45 2.6 12 2.6Z" />
    </svg>
  );
}
