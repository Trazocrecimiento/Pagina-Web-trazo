import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

type Cleanup = () => void;

let lenis: Lenis | null = null;
let tickerUpdate: ((time: number) => void) | null = null;
let context: gsap.Context | null = null;
let matchMedia: gsap.MatchMedia | null = null;
let initialized = false;
let disposed = false;
const cleanups: Cleanup[] = [];

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const FULL_MOTION = "(prefers-reduced-motion: no-preference)";

export function lockScroll(): void {
  document.documentElement.classList.add("scroll-locked");
  lenis?.stop();
}

export function unlockScroll(): void {
  document.documentElement.classList.remove("scroll-locked");
  lenis?.start();
}

function setupHeaderState(): void {
  const header = document.querySelector<HTMLElement>("[data-site-header]");
  if (!header) return;

  const update = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
  cleanups.push(() => window.removeEventListener("scroll", update));
}

function setupSpotlights(): void {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!canHover) return;

  const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-spotlight]"));
  for (const card of cards) {
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = card.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--spot-x", `${x}%`);
        card.style.setProperty("--spot-y", `${y}%`);
      });
    };

    const onLeave = () => {
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      card.style.removeProperty("--spot-x");
      card.style.removeProperty("--spot-y");
    };

    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerleave", onLeave);
    cleanups.push(() => {
      if (frame) cancelAnimationFrame(frame);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
    });
  }
}

function setupSmoothScroll(): void {
  lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    syncTouch: false,
    autoRaf: false,
    anchors: { offset: -76 },
  });

  lenis.on("scroll", ScrollTrigger.update);

  tickerUpdate = (time: number) => {
    lenis?.raf(time * 1000);
  };
  gsap.ticker.add(tickerUpdate);
  gsap.ticker.lagSmoothing(0);
}

function setupNarrative(): void {
  const steps = Array.from(document.querySelectorAll<HTMLElement>("[data-narrative-step]"));
  const markers = Array.from(document.querySelectorAll<HTMLElement>("[data-narrative-marker]"));
  if (!steps.length) return;

  const setActive = (activeIndex: number) => {
    steps.forEach((step, index) => {
      step.classList.toggle("is-active", index === activeIndex);
    });
    markers.forEach((marker, index) => {
      const active = index === activeIndex;
      marker.classList.toggle("is-active", active);
      if (active) marker.setAttribute("aria-current", "true");
      else marker.removeAttribute("aria-current");
    });
  };

  setActive(0);

  steps.forEach((step, index) => {
    ScrollTrigger.create({
      trigger: step,
      start: "top 62%",
      end: "bottom 38%",
      onToggle: (self) => {
        if (self.isActive) setActive(index);
      },
    });
  });
}

function setupAnimations(): void {
  const heroReveals = gsap.utils.toArray<HTMLElement>("[data-hero-reveal]");
  if (heroReveals.length) {
    gsap.from(heroReveals, {
      y: 22,
      opacity: 0,
      duration: 0.78,
      stagger: 0.085,
      ease: "power3.out",
      clearProps: "opacity,transform",
    });
  }

  const heroMockup = document.querySelector<HTMLElement>("[data-hero-mockup]");
  if (heroMockup) {
    gsap.fromTo(
      heroMockup,
      { y: 24, scale: 0.96 },
      {
        y: 0,
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-hero]",
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      },
    );
  }

  const revealTargets = gsap.utils.toArray<HTMLElement>("[data-reveal]");
  for (const target of revealTargets) {
    gsap.from(target, {
      y: 24,
      opacity: 0,
      duration: 0.7,
      ease: "power2.out",
      clearProps: "opacity,transform",
      scrollTrigger: {
        trigger: target,
        start: "top 88%",
        once: true,
      },
    });
  }
}

function setupDesktopMotion(): void {
  setupNarrative();

  const line = document.querySelector<HTMLElement>("[data-method-line]");
  if (line) {
    gsap.fromTo(
      line,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        transformOrigin: "left center",
        scrollTrigger: {
          trigger: "[data-method]",
          start: "top 72%",
          end: "bottom 64%",
          scrub: true,
        },
      },
    );
  }
}

function initialize(): void {
  disposed = false;
  document.documentElement.classList.add("js-ready");

  setupHeaderState();
  setupSpotlights();

  const reducedMotion = window.matchMedia(REDUCED_MOTION).matches;

  if (reducedMotion) {
    // Sin Lenis ni animaciones: el contenido ya es visible por defecto.
    document.documentElement.classList.remove("has-motion");
    return;
  }

  document.documentElement.classList.add("has-motion");
  setupSmoothScroll();

  matchMedia = gsap.matchMedia();

  context = gsap.context(() => {
    matchMedia?.add(FULL_MOTION, () => {
      setupAnimations();
    });

    matchMedia?.add(
      `(min-width: 1024px) and ${FULL_MOTION}`,
      () => {
        setupDesktopMotion();
      },
    );

    matchMedia?.add(
      `(max-width: 1023px) and ${FULL_MOTION}`,
      () => {
        setupNarrative();
        const line = document.querySelector<HTMLElement>("[data-method-line]");
        if (line) gsap.set(line, { scaleX: 0 });
      },
    );

    matchMedia?.add(
      `(min-width: 768px) and (max-width: 1023px) and ${FULL_MOTION}`,
      () => {
        const line = document.querySelector<HTMLElement>("[data-method-line]");
        if (!line) return;
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: "[data-method]",
              start: "top 72%",
              end: "bottom 64%",
              scrub: true,
            },
          },
        );
      },
    );
  }, document.body);

  const refreshAfterFonts = async () => {
    try {
      await document.fonts.ready;
      if (!disposed) ScrollTrigger.refresh();
    } catch {
      // La carga de fuentes no debe bloquear la página.
    }
  };
  void refreshAfterFonts();
}

function cleanup(): void {
  if (!initialized) return;
  initialized = false;
  disposed = true;

  for (const fn of cleanups.splice(0)) {
    try {
      fn();
    } catch {
      // Limpieza best-effort.
    }
  }

  matchMedia?.revert();
  matchMedia = null;
  context?.revert();
  context = null;

  if (tickerUpdate) {
    gsap.ticker.remove(tickerUpdate);
    tickerUpdate = null;
  }

  lenis?.destroy();
  lenis = null;

  document.documentElement.classList.remove(
    "has-motion",
    "js-ready",
    "scroll-locked",
  );
}

/**
 * Inicializa Lenis + GSAP ScrollTrigger una sola vez por documento.
 * Compatible con MPA y preparado para limpieza futura con ClientRouter.
 */
export function initSiteMotion(): void {
  if (initialized) return;

  const start = () => {
    if (initialized) return;
    initialized = true;
    initialize();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }

  window.addEventListener("pagehide", cleanup, { once: true });
  document.addEventListener("astro:before-swap", cleanup, { once: true });
}
