"use client";

import { useEffect, useRef } from "react";

/**
 * Full-bleed background loop. The file is a forward-then-reverse
 * "boomerang", so the loop has no visible seam. Paused for visitors
 * who ask for reduced motion; the poster (its first frame) stays.
 *
 * Lives in public/video, not public/media: nginx sends /media/* on
 * jtechlabs.ca to the Django backend (uploaded files).
 */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (mq.matches) v.pause();
      else v.play().catch(() => {});
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <video
      ref={ref}
      className="hero-video absolute inset-x-0 top-0 h-[60%] w-full object-cover [mask-image:linear-gradient(to_bottom,#000_45%,transparent_98%)] md:-top-[14%] md:h-[114%] md:[mask-image:none]"
      src="/video/hero-wave.mp4"
      poster="/video/hero-wave.jpg"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
    />
  );
}
