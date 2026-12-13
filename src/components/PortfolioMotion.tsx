"use client";

import { useEffect } from "react";
import { desktopMotionQuery, motionQuery } from "@/app/lib/portfolio-motion-media";

export default function PortfolioMotion() {
  useEffect(() => {
    const root = document.getElementById("portfolio-home");
    if (!root) return;

    let mounted = true;
    let loading = false;
    let dispose: (() => void) | undefined;
    const motion = window.matchMedia(motionQuery);
    const desktop = window.matchMedia(desktopMotionQuery);

    const playback = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        target.toggleAttribute("data-motion-paused", !isIntersecting);
      });
    });
    root.querySelectorAll(".portfolio-strip, [data-hero-ring]").forEach((element) => playback.observe(element));

    function loadMotion() {
      if (loading || !motion.matches) return;
      loading = true;
      nearSection.disconnect();
      void import("@/app/lib/portfolio-motion").then(({ mountPortfolioMotion }) => {
        if (mounted && root) dispose = mountPortfolioMotion(root);
      }).catch(() => {
        // The page remains usable if an optional animation chunk fails.
      });
    }

    const nearSection = new IntersectionObserver((entries) => {
      if (entries.some(({ isIntersecting }) => isIntersecting)) loadMotion();
    });

    function scheduleMotion() {
      nearSection.disconnect();
      if (!motion.matches || loading) return;
      if (desktop.matches && navigator.maxTouchPoints === 0) {
        loadMotion();
      } else {
        root?.querySelectorAll(".about-portrait, #services, [data-project], [data-process], [data-faq], #contact")
          .forEach((element) => nearSection.observe(element));
      }
    }

    motion.addEventListener("change", scheduleMotion);
    desktop.addEventListener("change", scheduleMotion);
    scheduleMotion();

    return () => {
      mounted = false;
      nearSection.disconnect();
      playback.disconnect();
      motion.removeEventListener("change", scheduleMotion);
      desktop.removeEventListener("change", scheduleMotion);
      dispose?.();
    };
  }, []);

  return null;
}
