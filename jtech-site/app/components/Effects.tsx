"use client";

import { useEffect } from "react";

/**
 * Page-wide effects, mounted once from layout.tsx:
 * - scroll reveals: adds .is-visible to each .reveal as it enters view;
 * - card spotlight: sets --mx/--my on the .panel under the cursor, which
 *   globals.css turns into a soft light on its edge (pointer devices only).
 */
export default function Effects() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const onMove = (ev: PointerEvent) => {
      const panel = (ev.target as Element | null)?.closest<HTMLElement>(".panel");
      if (!panel) return;
      const r = panel.getBoundingClientRect();
      panel.style.setProperty("--mx", `${ev.clientX - r.left}px`);
      panel.style.setProperty("--my", `${ev.clientY - r.top}px`);
    };
    if (fine) document.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      io.disconnect();
      if (fine) document.removeEventListener("pointermove", onMove);
    };
  }, []);

  return null;
}
