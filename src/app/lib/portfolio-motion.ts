import { gsap } from "gsap";

const desktopMotionQuery = "(prefers-reduced-motion: no-preference) and (min-width: 768px) and (hover: hover) and (pointer: fine) and (not (any-pointer: coarse))";

function loadHeroRing(ring: HTMLElement) {
  let active = true;
  let dispose: (() => void) | undefined;
  let idle: number | undefined;
  let timer: number | undefined;

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();

    const load = () => {
      void import("@/app/lib/hero-ring").then(({ mountHeroRing }) => {
        if (active) dispose = mountHeroRing(ring);
      }).catch(() => {
        // The SVG remains visible if the WebGL module can't start.
      });
    };

    if (typeof window.requestIdleCallback === "function") {
      idle = window.requestIdleCallback(load, { timeout: 1500 });
    } else {
      timer = window.setTimeout(load, 300);
    }
  });
  observer.observe(ring);

  return () => {
    active = false;
    observer.disconnect();
    if (idle !== undefined) window.cancelIdleCallback(idle);
    if (timer !== undefined) window.clearTimeout(timer);
    dispose?.();
  };
}

function attachMagneticHover(links: HTMLElement[]) {
  const listeners = new AbortController();

  for (const link of links) {
    const label = link.firstElementChild;
    if (!label) continue;

    const xTo = gsap.quickTo(label, "x", { duration: .28, ease: "power2.out" });
    const yTo = gsap.quickTo(label, "y", { duration: .28, ease: "power2.out" });
    const options = { passive: true, signal: listeners.signal };

    link.addEventListener("pointermove", (event) => {
      const bounds = link.getBoundingClientRect();
      xTo((event.clientX - bounds.left - bounds.width / 2) * .12);
      yTo((event.clientY - bounds.top - bounds.height / 2) * .18);
    }, options);
    link.addEventListener("pointerleave", () => {
      xTo(0);
      yTo(0);
    }, options);
  }

  return () => listeners.abort();
}

export function mountPortfolioMotion(root: HTMLElement) {
  const media = gsap.matchMedia(root);
  const ring = root.querySelector<HTMLElement>("[data-hero-ring]");

  media.add(desktopMotionQuery, () => {
    if (navigator.maxTouchPoints !== 0) return;

    const detachHover = attachMagneticHover(Array.from(root.querySelectorAll("[data-magnetic]")));
    const unmountRing = ring && loadHeroRing(ring);

    return () => {
      detachHover();
      unmountRing?.();
    };
  });

  return () => media.revert();
}
