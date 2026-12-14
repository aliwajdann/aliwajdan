"use client";

import dynamic from "next/dynamic";
import { useEffect, useSyncExternalStore } from "react";
import { isLiteMode, liteModeQuery } from "@/app/lib/motion";

const DesktopPortfolioMotion = dynamic(() => import("./DesktopPortfolioMotion"), { ssr: false });

function subscribeToLiteMode(onChange: () => void) {
  const query = window.matchMedia(liteModeQuery);
  if (query.addEventListener) {
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }

  query.addListener(onChange);
  return () => query.removeListener(onChange);
}

export default function PortfolioMotion() {
  const liteMode = useSyncExternalStore(subscribeToLiteMode, isLiteMode, () => true);

  useEffect(() => {
    const root = document.getElementById("portfolio-home");
    if (!root || !("IntersectionObserver" in window)) return;

    const playbackTargets = root.querySelectorAll(".portfolio-strip, [data-hero-ring]");
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        target.toggleAttribute("data-motion-paused", !isIntersecting);
      }
    });

    playbackTargets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return liteMode ? null : <DesktopPortfolioMotion />;
}
