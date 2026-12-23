import AppCard, { AppIcon } from "./components/AppCard";
import HeroVideo from "./components/HeroVideo";
import { Logo } from "./components/Logo";
import SiteHeader from "./components/SiteHeader";
import { apps } from "./apps";

const EMAIL = "info@jtechlabs.ca";

const pillars = [
  {
    title: "We build AI tools",
    body: "Apps where AI does the tedious part: reading a receipt, planning a photo, sorting a pile of screenshots. You get the result, not a chatbot.",
    icon: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z",
  },
  {
    title: "We put AI to work",
    body: "AI coding, design and testing tools run through our whole process. A small team ships polished apps quickly, and spends its time on the details people notice.",
    icon: "M4 17l6-6-6-6M12 19h8",
  },
  {
    title: "Private by design",
    body: "Wherever we can, the AI runs on your device with Apple Intelligence and Vision. When a feature needs the cloud, we say so and ask first.",
    icon: "M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3Z",
  },
];

const services = [
  {
    title: "AI strategy",
    body: "We map how your team works today, find where AI saves real hours, and leave you with a clear, costed plan, not a slide deck of buzzwords.",
    tags: ["Workshops", "Roadmap", "Tool selection"],
    icon: "M3 12h4l3-8 4 16 3-8h4",
  },
  {
    title: "Custom AI apps",
    body: "iPhone, iPad and Mac apps with on-device or cloud AI, built and shipped to the App Store the same way we build our own.",
    tags: ["iOS", "macOS", "App Store"],
    icon: "M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM11 18h2",
  },
  {
    title: "AI integration",
    body: "Add document reading, smart search, assistants or automation to the software and data you already have.",
    tags: ["APIs", "OCR", "Automation"],
    icon: "M9 7H6a3 3 0 0 0 0 6h3M15 7h3a3 3 0 0 1 0 6h-3M8 10h8",
  },
  {
    title: "Team enablement",
    body: "Hands-on training so your people use AI coding, writing and design tools safely, with guidelines that fit your business.",
    tags: ["Training", "Guidelines", "Privacy"],
    icon: "M16 19v-1a4 4 0 0 0-8 0v1M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM20 19v-1a3 3 0 0 0-2-2.8M17 5.2a3 3 0 0 1 0 5.6",
  },
];

const steps = [
  ["Find a real problem", "Every app starts with a chore we, or people we know, deal with every day."],
  ["Prototype with AI", "We test ideas against real models in days, and keep only what works reliably."],
  ["Ship and refine", "We launch small, listen to reviews, and keep improving in regular updates."],
];

const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];

export default function Home() {
  const used = new Set(apps.flatMap((a) => a.platforms));
  const platforms = ["iPhone", "iPad", "Mac", "Apple Watch", "Apple TV", "Vision Pro"].filter((p) => used.has(p));
  const withAi = apps.filter((a) => a.ai).length;
  const live = apps.filter((a) => a.status === "Available").length;
  const appCount = WORDS[apps.length] ?? String(apps.length);

  return (
    <>
      <SiteHeader />

      {/* Architectural guide lines at the container edges (desktop). */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-1/2 z-[1] hidden w-full max-w-[1200px] -translate-x-1/2 border-x border-white/[0.06] xl:block"
      />

      {/* ============================ HERO ============================ */}
      <section id="top" className="relative isolate flex min-h-[640px] flex-col overflow-hidden h-[100svh]">
        <HeroVideo />
        {/* Scrims: a soft top band for the nav, a deep bottom fade for the copy. */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/70 to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-black from-25% via-black/80 to-transparent" />

        {/* Room for the fixed header */}
        <div aria-hidden="true" className="h-[68px] shrink-0 md:h-[76px]" />

        {/* Copy, anchored to the bottom */}
        <div className="relative z-10 flex flex-1 items-end justify-center px-5 pb-10 md:pb-14">
          <div className="flex w-full max-w-[980px] flex-col items-center text-center">
            <span className="badge appear appear--pop mb-6" style={{ "--d": "0.22s" } as React.CSSProperties}>
              <svg viewBox="0 0 24 24" className="h-4 w-4 drop-shadow-[0_0_3px_rgba(255,255,255,0.45)]" fill="#fff" aria-hidden="true">
                <path d="M12 2.6C12.55 2.6 12.88 3.15 13.08 4.7c.62 4.7 1.52 5.6 6.22 6.22 1.55.2 2.1.53 2.1 1.08s-.55.88-2.1 1.08c-4.7.62-5.6 1.52-6.22 6.22-.2 1.55-.53 2.1-1.08 2.1s-.88-.55-1.08-2.1c-.62-4.7-1.52-5.6-6.22-6.22C3.15 12.88 2.6 12.55 2.6 12s.55-.88 2.1-1.08c4.7-.62 5.6-1.52 6.22-6.22C11.12 3.15 11.45 2.6 12 2.6Z" />
              </svg>
              AI Product Studio &amp; Consultancy
            </span>

            <h1 className="text-[clamp(38px,6.4vw,84px)] leading-[1.04] font-medium tracking-[-0.045em] [text-shadow:0_16px_38px_rgba(0,0,0,0.35)]">
              <span className="headline-line">
                <span className="appear appear--mask" style={{ "--d": "0.42s" } as React.CSSProperties}>
                  Everyday apps,
                </span>
              </span>
              <span className="headline-line">
                <span className="appear appear--mask" style={{ "--d": "0.62s" } as React.CSSProperties}>
                  with <span className="accent">intelligence</span> inside.
                </span>
              </span>
            </h1>

            <p
              className="appear appear--soft mt-5 max-w-[540px] text-[15.5px] leading-[1.55] tracking-[-0.015em] text-[#a3a3a3] md:text-[17px]"
              style={{ "--d": "0.82s", animationDuration: "1.25s" } as React.CSSProperties}
            >
              JTECH Digital builds AI-powered apps for iPhone, iPad and Mac, and helps teams put
              AI to work. Private by design, polished to the pixel.
            </p>

            <div className="mt-8 flex w-full flex-col items-center justify-center gap-2.5 sm:w-auto sm:flex-row">
              <a href="#apps" className="btn btn-solid appear appear--btn w-full !h-12 !px-6 sm:w-auto" style={{ "--d": "0.96s" } as React.CSSProperties}>
                Explore our apps
              </a>
              <a href="#consult" className="btn btn-ghost appear appear--side w-full !h-12 !px-6 sm:w-auto" style={{ "--d": "1.1s" } as React.CSSProperties}>
                Book a consult
              </a>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="relative z-10 flex flex-col items-center gap-3 px-5 pb-[max(28px,env(safe-area-inset-bottom))] text-[13.5px] tracking-[-0.015em] text-[#d8d8d8] sm:flex-row sm:justify-between md:px-16 md:pb-9">
          <Stat d="1.12s" icon={<StoreIcon />}>{live} apps live on the App Store</Stat>
          <Stat d="1.28s" icon={<SparkTile />}>{withAi} apps with AI inside</Stat>
          <Stat d="1.44s" icon={<DevicesIcon />}>{platforms.join(" · ")}</Stat>
        </div>
      </section>

      <main className="relative z-10">
        {/* ============================ APP STRIP ============================ */}
        <section aria-label="Our apps" className="border-y border-white/[0.08] py-7">
          <div className="mx-auto flex max-w-[1200px] items-center gap-8 px-5 md:px-12">
            <p className="label hidden shrink-0 md:block">On the App Store</p>
            <div className="marquee relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
              <div className="marquee-track flex w-max gap-10">
                {[...apps, ...apps].map((app, i) => (
                  <span
                    key={`${app.name}-${i}`}
                    aria-hidden={i >= apps.length}
                    className="flex items-center gap-3 text-[14px] whitespace-nowrap text-white/60"
                  >
                    <AppIcon app={app} size={28} />
                    {app.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================ STUDIO ============================ */}
        <section id="studio" className="mx-auto max-w-[1200px] scroll-mt-20 px-5 py-28 md:px-12 md:py-40">
          <SectionHead index="01" label="Studio">
            AI is what we make,
            <br />
            <span className="accent">and how we make it.</span>
          </SectionHead>
          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {pillars.map((p, i) => (
              <div key={p.title} className="panel reveal p-8" style={{ "--rd": `${i * 0.1}s` } as React.CSSProperties}>
                <span className="mb-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04]">
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={p.icon} />
                  </svg>
                </span>
                <h3 className="text-[20px] font-medium tracking-[-0.03em]">{p.title}</h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-white/50">{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ============================ APPS ============================ */}
        <section id="apps" className="relative scroll-mt-20 border-t border-white/[0.08]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.045),transparent_70%)]"
          />
          <div className="relative mx-auto max-w-[1200px] px-5 py-28 md:px-12 md:py-40">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <SectionHead index="02" label="Apps">
                {appCount} apps.
                <br />
                <span className="accent">One idea each.</span>
              </SectionHead>
              <p className="reveal max-w-sm text-[15px] leading-relaxed text-white/50 md:text-right">
                Each one solves one problem well. Most are on the App Store now, and more are on the
                way.
              </p>
            </div>

            <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {apps.map((app, i) => (
                <div key={app.name} className="reveal flex" style={{ "--rd": `${(i % 3) * 0.1}s` } as React.CSSProperties}>
                  <AppCard app={app} index={i} />
                </div>
              ))}
              <a
                href="#contact"
                className="panel reveal group flex flex-col justify-end !border-dashed p-8 md:col-span-2 lg:col-span-2"
              >
                <p className="label">Next up</p>
                <p className="mt-4 text-[clamp(26px,3vw,36px)] leading-[1.1] font-medium tracking-[-0.04em]">
                  More apps are on the way. <span className="accent">Got an idea?</span>
                </p>
                <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-white/50">
                  Tell us about a problem you wish an app would solve.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium">
                  Share an idea
                  <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* ============================ CONSULT ============================ */}
        <section id="consult" className="relative scroll-mt-20 border-t border-white/[0.08]">
          <div className="mx-auto max-w-[1200px] px-5 py-28 md:px-12 md:py-40">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <SectionHead index="03" label="Consult">
                Bring AI into your business,
                <br />
                <span className="accent">with people who ship it.</span>
              </SectionHead>
              <div className="reveal max-w-sm lg:text-right">
                <p className="text-[15px] leading-relaxed text-white/50">
                  The same team that builds our apps helps yours. We start from your real workflows,
                  pick tools that fit, and stay until they work in daily use.
                </p>
                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row lg:justify-end">
                  <a
                    href={`mailto:${EMAIL}?subject=${encodeURIComponent("Consultation request")}`}
                    className="btn btn-solid !h-12 !px-6"
                  >
                    Book a consult <span aria-hidden="true">→</span>
                  </a>
                  <a href="#apps" className="btn btn-ghost !h-12 !px-6">
                    See our work
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((svc, i) => (
                <div key={svc.title} className="panel reveal flex flex-col p-7" style={{ "--rd": `${i * 0.08}s` } as React.CSSProperties}>
                  <div className="mb-8 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04]">
                      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={svc.icon} />
                      </svg>
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.2em] text-white/35">0{i + 1}</span>
                  </div>
                  <h3 className="text-[19px] font-medium tracking-[-0.03em]">{svc.title}</h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-white/50">{svc.body}</p>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
                    {svc.tags.map((t) => (
                      <li key={t} className="rounded-md border border-white/10 px-2 py-0.5 font-mono text-[11px] text-white/50">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ PROCESS ============================ */}
        <section id="process" className="mx-auto max-w-[1200px] scroll-mt-20 px-5 py-28 md:px-12 md:py-40">
          <SectionHead index="04" label="Process">
            From everyday problem
            <br />
            <span className="accent">to the App Store.</span>
          </SectionHead>
          <ol className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
            {steps.map(([title, body], i) => (
              <li key={title} className="reveal" style={{ "--rd": `${i * 0.12}s` } as React.CSSProperties}>
                <div className="mb-6 flex items-center gap-4">
                  <span className="font-mono text-[12px] tracking-[0.2em] text-white/50">0{i + 1}</span>
                  <span className="h-px flex-1 bg-gradient-to-r from-white/40 to-white/0" />
                </div>
                <h3 className="text-[20px] font-medium tracking-[-0.03em]">{title}</h3>
                <p className="mt-3 max-w-[34ch] text-[14.5px] leading-relaxed text-white/50">{body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ============================ CONTACT ============================ */}
        <section id="contact" className="scroll-mt-20 px-5 pb-24 md:px-12 md:pb-32">
          <div className="panel reveal relative mx-auto max-w-[1200px] overflow-hidden !rounded-[32px] px-6 py-20 text-center md:py-28">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_circle_at_50%_0%,rgba(255,255,255,0.12),transparent_70%)]"
            />
            <div className="relative">
              <p className="label">[ 05 ] Contact</p>
              <h2 className="mt-6 text-[clamp(36px,5.4vw,72px)] leading-[1.04] font-medium tracking-[-0.045em]">
                Have an idea,
                <br />
                <span className="accent">or a question?</span>
              </h2>
              <p className="mx-auto mt-6 max-w-[480px] text-[15.5px] leading-relaxed text-white/50">
                Questions about our apps, partnerships, or a problem AI could solve for you. We read
                every message.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
                <a href={`mailto:${EMAIL}`} className="btn btn-solid !h-12 !px-6">
                  {EMAIL}
                  <span aria-hidden="true">→</span>
                </a>
                <a href="#apps" className="btn btn-ghost !h-12 !px-6">
                  Explore our apps
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ============================ FOOTER ============================ */}
      <footer className="relative z-10 border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-5 px-5 py-10 text-[13px] text-white/45 md:flex-row md:px-12">
          <Logo />
          <p>© {new Date().getFullYear()} JTECH Digital Ltd. All rights reserved.</p>
          <a href={`mailto:${EMAIL}`} className="transition hover:text-white">
            {EMAIL}
          </a>
        </div>
      </footer>
    </>
  );
}

/* ------------------------------------------------------------------ */

function SectionHead({ index, label, children }: { index: string; label: string; children: React.ReactNode }) {
  return (
    <div className="reveal">
      <p className="label">
        [ {index} ] {label}
      </p>
      <h2 className="mt-6 text-[clamp(34px,4.6vw,60px)] leading-[1.06] font-medium tracking-[-0.045em]">
        {children}
      </h2>
    </div>
  );
}

function Stat({ d, icon, children }: { d: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="appear appear--stat inline-flex items-center gap-3 whitespace-nowrap" style={{ "--d": d } as React.CSSProperties}>
      {icon}
      {children}
    </span>
  );
}

function StoreIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <rect x="2.4" y="2.4" width="19.2" height="19.2" rx="6.2" fill="#fff" />
      <path d="M12 7.1v7.4M8.15 12.35 12 16.2l3.85-3.85" fill="none" stroke="#111" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SparkTile() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <defs>
        <linearGradient id="spark-l" x1="3" y1="2" x2="14" y2="22">
          <stop offset="0" stopColor="#fff" stopOpacity="0.38" />
          <stop offset="1" stopColor="#3a3a3a" stopOpacity="0.62" />
        </linearGradient>
      </defs>
      <rect x="2.4" y="2.4" width="19.2" height="19.2" rx="6.2" fill="url(#spark-l)" stroke="rgba(255,255,255,0.35)" strokeWidth="0.8" />
      <path d="M12 6.5c.3 2.9 1.6 4.2 4.5 4.5-2.9.3-4.2 1.6-4.5 4.5-.3-2.9-1.6-4.2-4.5-4.5 2.9-.3 4.2-1.6 4.5-4.5Z" fill="#fff" />
    </svg>
  );
}

function DevicesIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#e8e8e8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="4.5" width="14" height="10" rx="1.6" />
      <path d="M1.5 17.5h16" />
      <rect x="17.5" y="8.5" width="5" height="10" rx="1.2" fill="#000" />
    </svg>
  );
}
