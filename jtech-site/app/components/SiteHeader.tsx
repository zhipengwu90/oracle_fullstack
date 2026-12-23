"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";

export const NAV = [
  { label: "Studio", href: "#studio" },
  { label: "Apps", href: "#apps" },
  { label: "Consult", href: "#consult" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

/**
 * Fixed header. Transparent over the hero, frosted glass once the page
 * scrolls. Below 768px the links move into a full-screen menu opened by
 * the burger; it closes on link tap, Escape, or widening the window.
 */
export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onWide = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled || open
            ? "border-b border-white/[0.08] bg-black/60 backdrop-blur-xl backdrop-saturate-150"
            : "border-b border-transparent"
        }`}
      >
        <div className="grid h-[68px] grid-cols-[1fr_auto] items-center gap-3 px-5 md:h-[76px] md:grid-cols-[1fr_auto_1fr] md:px-10">
          <a
            href="#top"
            onClick={close}
            aria-label="JTECH Digital home"
            className="appear appear--scale relative z-[70] justify-self-start"
            style={{ "--d": "0.08s" } as React.CSSProperties}
          >
            <Logo />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
            {NAV.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                className={`metal-pill appear !h-9 !px-4 !text-[13.5px] ${i % 2 ? "appear--soft" : "appear--scale"}`}
                style={{ "--d": `${0.16 + i * 0.1}s` } as React.CSSProperties}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="relative z-[70] flex items-center gap-2 justify-self-end">
            <a
              href="#consult"
              onClick={close}
              className="btn btn-solid appear appear--scale !h-10 !px-4 max-[380px]:hidden"
              style={{ "--d": "0.34s" } as React.CSSProperties}
            >
              Book a consult
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-controls="mobile-menu"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="appear appear--scale grid h-10 w-10 place-items-center rounded-[7px] border border-white/20 bg-black/40 transition hover:border-white/40 hover:bg-white/5 md:hidden"
              style={{ "--d": "0.34s" } as React.CSSProperties}
            >
              <span className="relative block h-3 w-4" aria-hidden="true">
                <span
                  className={`absolute left-0 top-0 h-[1.5px] w-4 rounded bg-white transition duration-300 ${
                    open ? "translate-y-[5.25px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[5.25px] h-[1.5px] w-4 rounded bg-white transition duration-200 ${
                    open ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[10.5px] h-[1.5px] w-4 rounded bg-white transition duration-300 ${
                    open ? "-translate-y-[5.25px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-0 z-[45] flex flex-col bg-black/70 px-5 pt-[max(96px,calc(env(safe-area-inset-top)+88px))] pb-10 backdrop-blur-2xl transition-[opacity,visibility] duration-300 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-2.5">
          {NAV.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={close}
              className={`metal-pill !h-14 justify-between !rounded-[10px] !px-5 !text-[19px] !transition-[opacity,translate,background,border-color] !duration-500 ${
                open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${60 + i * 50}ms` : "0ms" }}
            >
              {item.label}
              <span className="font-mono text-[11px] tracking-[0.2em] text-white/40">0{i + 1}</span>
            </a>
          ))}
        </nav>
        <a
          href="mailto:info@jtechlabs.ca"
          onClick={close}
          className="mt-auto text-center text-[14px] text-white/50"
        >
          info@jtechlabs.ca
        </a>
      </div>
    </>
  );
}
