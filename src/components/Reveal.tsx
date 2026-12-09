"use client";

import { useEffect } from "react";

/**
 * Scroll-reveal for `.reveal` elements.
 * Content is visible by default; the hidden state only applies once this
 * script has run (via `data-reveal` on <html>), so if JS fails to load
 * nothing stays invisible.
 */
export default function Reveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));

    // Anything already on screen shows immediately — no flash.
    const vh = window.innerHeight;
    for (const el of els) {
      if (el.getBoundingClientRect().top < vh) el.classList.add("is-in");
    }
    document.documentElement.dataset.reveal = "on";

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.filter((el) => !el.classList.contains("is-in")).forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, []);

  return null;
}
