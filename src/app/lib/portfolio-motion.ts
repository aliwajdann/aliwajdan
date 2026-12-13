import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { desktopMotionQuery, motionQuery } from "./portfolio-motion-media";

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
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia(root);
  const ring = root.querySelector<HTMLElement>("[data-hero-ring]");
  const revealed = new WeakSet<Element>();

  media.add({ motion: motionQuery, desktop: desktopMotionQuery }, (context) => {
    if (!context.conditions?.motion) return;

    const desktop = context.conditions.desktop && navigator.maxTouchPoints === 0;
    const selector = desktop ? "[data-reveal]" : "[data-reveal], [data-process-card], [data-project-card]";
    const reveal = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target;
        reveal.unobserve(element);
        revealed.add(element);
        context.add(() => {
          gsap.from(element, {
            y: 22,
            duration: .42,
            ease: "power2.out",
            clearProps: "transform",
          });
        });
      }
    }, { rootMargin: "0px 0px -8% 0px" });

    root.querySelectorAll(selector).forEach((element) => {
      if (revealed.has(element)) return;
      if (!desktop) {
        reveal.observe(element);
        return;
      }
      const bounds = element.getBoundingClientRect();
      if (window.scrollY > 0 ? bounds.bottom > 0 : bounds.top >= window.innerHeight) {
        reveal.observe(element);
      }
    });

    if (!desktop) return () => reveal.disconnect();

    root.querySelectorAll("[data-project-card]").forEach((card) => {
      gsap.fromTo(card,
        { transformPerspective: 1600, rotationY: -14, rotationX: 5, y: 36 },
        {
          rotationY: -3,
          rotationX: 1,
          y: 0,
          ease: "none",
          scrollTrigger: { trigger: card, start: "top 94%", end: "top 28%", scrub: true },
        },
      );
    });

    const process = root.querySelector<HTMLElement>("[data-process]");
    const cards = Array.from(process?.querySelectorAll<HTMLElement>("[data-process-card]") ?? []);
    if (process && cards.length === 3) {
      gsap.from(cards, {
        x: (index: number) => cards[1].offsetLeft - cards[index].offsetLeft + (index - 1) * 14,
        y: (index: number) => (2 - index) * 15,
        rotation: (index: number) => (index - 1) * 3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: process,
          start: "top 96%",
          end: "top 56%",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    }

    const faq = root.querySelector("[data-faq]");
    const refresh = () => ScrollTrigger.refresh();
    faq?.addEventListener("toggle", refresh, true);

    const detachHover = attachMagneticHover(Array.from(root.querySelectorAll("[data-magnetic]")));
    const unmountRing = ring && loadHeroRing(ring);

    return () => {
      reveal.disconnect();
      faq?.removeEventListener("toggle", refresh, true);
      detachHover();
      unmountRing?.();
    };
  });

  return () => media.revert();
}
