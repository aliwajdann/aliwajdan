"use client";

import { ArrowUpRight } from "lucide-react";

export default function HeroButton() {
  return (
    <a
      className="portfolio-button hero-button"
      href="#contact"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || !matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
        const button = event.currentTarget;
        const { left, top, width, height } = button.getBoundingClientRect();
        button.style.setProperty("--magnet-x", `${(event.clientX - left - width / 2) * 0.09}px`);
        button.style.setProperty("--magnet-y", `${(event.clientY - top - height / 2) * 0.16}px`);
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty("--magnet-x");
        event.currentTarget.style.removeProperty("--magnet-y");
      }}
    >
      Let’s build something <ArrowUpRight size={19} aria-hidden="true" />
    </a>
  );
}
