import AppCard, { AppIcon } from "./components/AppCard";
import { Logo } from "./components/Logo";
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

const steps = [
  ["Find a real problem", "Every app starts with a chore we, or people we know, deal with every day."],
  ["Prototype with AI", "We test ideas against real models in days, and keep only what works reliably."],
  ["Ship and refine", "We launch small, listen to reviews, and keep improving in regular updates."],
];

export default function Home() {
  const platforms = new Set(apps.flatMap((a) => a.platforms));
  const withAi = apps.filter((a) => a.ai).length;
  const live = apps.filter((a) => a.status === "Available").length;
  const heroApps = apps.slice(0, 6);

  return (
    <>
      {/* ---------- Header ---------- */}
      <header className="sticky top-0 z-50 border-b border-line/70 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#top" aria-label="JTECH Digital home">
            <Logo />
          </a>
          <nav className="flex items-center gap-7 text-sm font-medium">
            <a href="#apps" className="hidden text-muted hover:text-foreground sm:block">Apps</a>
            <a href="#what-we-do" className="hidden text-muted hover:text-foreground sm:block">What we do</a>
            <a href="#how" className="hidden text-muted hover:text-foreground md:block">How we work</a>
            <a
              href="#contact"
              className="rounded-full bg-foreground px-4 py-2 text-background transition hover:opacity-85"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* ---------- Hero ---------- */}
        <section className="relative overflow-hidden">
          <div className="hero-grid pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute top-[-20%] left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl" />

          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pt-20 pb-24 md:pt-28 md:pb-32 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-xs font-semibold tracking-wide text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
                AI product studio
              </p>
              <h1 className="text-5xl leading-[1.04] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
                Useful apps,
                <br />
                <span className="text-gradient">with AI inside.</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
                JTECH Digital Ltd. builds AI-powered apps for iPhone, iPad and Mac, and uses AI
                tools at every step to make them. Small, focused apps that save you time and keep
                your data yours.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href="#apps"
                  className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:brightness-110"
                >
                  See our apps
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-line bg-surface px-6 py-3 text-sm font-semibold transition hover:border-foreground/30"
                >
                  Get in touch
                </a>
              </div>
            </div>

            {/* App icon cluster */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="rounded-[2.5rem] border border-line bg-surface/70 px-5 pt-8 pb-12 shadow-2xl sm:px-8 shadow-black/5 backdrop-blur">
                <div className="grid grid-cols-3 gap-x-4 gap-y-6 sm:gap-x-6">
                  {heroApps.map((app, i) => (
                    <div
                      key={app.name}
                      className="float flex flex-col items-center gap-2"
                      style={{ animationDelay: `${i * -1.1}s` }}
                    >
                      <AppIcon app={app} size={64} />
                      <span className="text-center text-[11px] font-medium text-muted">
                        {app.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-2xl whitespace-nowrap border border-line bg-surface px-4 py-3 shadow-xl shadow-black/5">
                <p className="font-mono text-[11px] text-muted">on-device AI</p>
                <p className="text-sm font-semibold">Apple Intelligence · Vision</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Stats ---------- */}
        <section className="border-y border-line bg-surface">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-6 py-10 text-center md:grid-cols-4">
            <Stat value={String(apps.length)} label="Apps built" />
            <Stat value={String(withAi)} label="With AI features" />
            <Stat value={String(platforms.size)} label="Apple platforms" />
            <Stat value={String(live)} label="On the App Store" />
          </dl>
        </section>

        {/* ---------- What we do ---------- */}
        <section id="what-we-do" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24 md:py-32">
          <SectionHeading
            eyebrow="What we do"
            title="Building with AI, and building AI tools."
            intro="AI is both what we make and how we make it."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {pillars.map((p) => (
              <div key={p.title} className="rounded-3xl border border-line bg-surface p-8">
                <span className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={p.icon} />
                  </svg>
                </span>
                <h3 className="text-lg font-bold tracking-tight">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Apps ---------- */}
        <section id="apps" className="scroll-mt-20 border-t border-line bg-foreground/[0.02]">
          <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <SectionHeading
              eyebrow="Our apps"
              title="What we've built"
              intro="Each one solves one problem well. Several are on their way to the App Store."
            />
            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {apps.map((app) => (
                <AppCard key={app.name} app={app} />
              ))}
              <a
                href="#contact"
                className="group flex flex-col justify-center rounded-3xl border border-dashed border-line p-8 transition hover:border-accent/50 md:col-span-2 lg:col-span-2"
              >
                <p className="font-mono text-xs font-semibold tracking-widest text-muted uppercase">
                  Next up
                </p>
                <p className="mt-3 text-2xl font-bold tracking-tight">
                  More apps are on the way.
                </p>
                <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted">
                  Got a problem you wish an app would solve? Tell us about it.
                </p>
                <span className="mt-5 text-sm font-semibold text-accent">
                  Share an idea <span aria-hidden="true" className="inline-block transition group-hover:translate-x-0.5">→</span>
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* ---------- How we work ---------- */}
        <section id="how" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24 md:py-32">
          <SectionHeading eyebrow="How we work" title="From everyday problem to App Store" />
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {steps.map(([title, body], i) => (
              <li key={title} className="border-t-2 border-foreground pt-6">
                <span className="font-mono text-sm text-accent">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-bold tracking-tight">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="scroll-mt-20 px-6 pb-24 md:pb-32">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-foreground px-8 py-16 text-center text-background md:py-24">
            <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-accent/40 blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
                Have an idea, or a question?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-background/70">
                Questions about our apps, partnerships, or a problem AI could solve for you.
                We read every message.
              </p>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-10 inline-flex items-center gap-2 rounded-full bg-background px-7 py-3.5 text-base font-semibold text-foreground transition hover:opacity-90"
              >
                {EMAIL}
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted sm:flex-row">
          <Logo />
          <p>© {new Date().getFullYear()} JTECH Digital Ltd. All rights reserved.</p>
          <a href={`mailto:${EMAIL}`} className="hover:text-foreground">{EMAIL}</a>
        </div>
      </footer>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col-reverse">
      <dt className="mt-1 text-sm text-muted">{label}</dt>
      <dd className="text-4xl font-extrabold tracking-tight">{value}</dd>
    </div>
  );
}

function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="mb-3 font-mono text-xs font-semibold tracking-widest text-accent uppercase">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}
