import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

type Cleanup = () => void;

let lenis: Lenis | null = null;
let tickerUpdate: ((time: number) => void) | null = null;
let context: gsap.Context | null = null;
let mm: gsap.MatchMedia | null = null;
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

export function scrollToY(top: number, immediate = false): void {
  if (lenis) {
    lenis.scrollTo(top, {
      immediate,
      duration: immediate ? 0 : 0.95,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }
  window.scrollTo({ top, behavior: immediate ? "auto" : "smooth" });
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
    anchors: { offset: -84 },
  });

  lenis.on("scroll", ScrollTrigger.update);

  tickerUpdate = (time: number) => {
    lenis?.raf(time * 1000);
  };
  gsap.ticker.add(tickerUpdate);
  gsap.ticker.lagSmoothing(0);
}

function setupStageTilt(): void {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!finePointer) return;

  const stages = Array.from(document.querySelectorAll<HTMLElement>("[data-stage-tilt]"));
  for (const stage of stages) {
    const scene = stage.querySelector<HTMLElement>("[data-stage-scene]");
    if (!scene) continue;

    gsap.set(scene, { transformPerspective: 1500 });
    const rotX = gsap.quickTo(scene, "rotationX", {
      duration: 0.65,
      ease: "power3.out",
    });
    const rotY = gsap.quickTo(scene, "rotationY", {
      duration: 0.65,
      ease: "power3.out",
    });

    const onMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      rotY(nx * 10);
      rotX(-ny * 10);
    };

    const onLeave = () => {
      rotX(0);
      rotY(0);
    };

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    cleanups.push(() => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(scene);
      gsap.set(scene, { clearProps: "transform" });
    });
  }
}

function setupHeroStage(): void {
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  const stage = hero?.querySelector<HTMLElement>("[data-stage-untilt]");
  if (!hero || !stage) return;

  const isDesktop = window.matchMedia("(min-width: 768px)").matches;
  gsap.fromTo(
    stage,
    { rotateX: isDesktop ? 13 : 8, scale: isDesktop ? 0.95 : 0.97, y: isDesktop ? 22 : 10 },
    {
      rotateX: 0,
      scale: 1,
      y: 0,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom 62%",
        scrub: 1,
        invalidateOnRefresh: true,
      },
    },
  );
}

function setupParallax(): void {
  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
  for (const item of items) {
    const speed = Number(item.dataset.parallax || 0);
    if (!speed) continue;
    const scope =
      item.closest<HTMLElement>(
        "[data-hero], .trust-strip, .showcase, .bento-section, .ai-section, .metrics, .method, .final-cta",
      ) ??
      item.parentElement ??
      item;

    gsap.fromTo(
      item,
      { y: -speed },
      {
        y: speed,
        ease: "none",
        scrollTrigger: {
          trigger: scope,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.1,
          invalidateOnRefresh: true,
        },
      },
    );
  }
}

function setupAnimations(): void {
  const heroReveals = gsap.utils.toArray<HTMLElement>("[data-hero-reveal]");
  if (heroReveals.length) {
    gsap.from(heroReveals, {
      y: 26,
      opacity: 0,
      duration: 0.82,
      stagger: 0.085,
      ease: "power3.out",
      clearProps: "opacity,transform",
    });
  }

  const revealTargets = gsap.utils.toArray<HTMLElement>("[data-reveal]");
  for (const target of revealTargets) {
    gsap.from(target, {
      y: 26,
      opacity: 0,
      duration: 0.72,
      ease: "power3.out",
      clearProps: "opacity,transform",
      scrollTrigger: {
        trigger: target,
        start: "top 88%",
        once: true,
      },
    });
  }
}

function setupMethodLine(): void {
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
}

function setupCounters(): void {
  const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
  for (const el of counters) {
    const target = Number(el.dataset.count || 0);
    const decimals = Number(el.dataset.decimals || 0);
    if (!Number.isFinite(target)) continue;

    const formatter = new Intl.NumberFormat("es-CO", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });

    ScrollTrigger.create({
      trigger: el,
      start: "top 86%",
      once: true,
      onEnter: () => {
        const state = { value: 0 };
        gsap.to(state, {
          value: target,
          duration: 1.45,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = formatter.format(state.value);
          },
          onComplete: () => {
            el.textContent = formatter.format(target);
          },
        });
      },
    });
  }
}

function setupBars(): void {
  const charts = Array.from(document.querySelectorAll<HTMLElement>("[data-bar-chart]"));
  for (const chart of charts) {
    const bars = Array.from(chart.querySelectorAll<HTMLElement>("[data-bar]"));
    if (!bars.length) continue;
    gsap.from(bars, {
      scaleY: 0,
      transformOrigin: "bottom center",
      duration: 0.95,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: {
        trigger: chart,
        start: "top 82%",
        once: true,
      },
    });
  }
}

function initialize(): void {
  disposed = false;
  document.documentElement.classList.add("js-ready");

  setupHeaderState();
  setupSpotlights();

  const reducedMotion = window.matchMedia(REDUCED_MOTION).matches;

  if (reducedMotion) {
    document.documentElement.classList.remove("has-motion");
    return;
  }

  document.documentElement.classList.add("has-motion");
  setupSmoothScroll();
  setupStageTilt();

  mm = gsap.matchMedia();

  context = gsap.context(() => {
    setupAnimations();
    setupHeroStage();
    setupCounters();
    setupBars();

    mm?.add(FULL_MOTION, () => {
      setupMethodLine();
    });

    mm?.add(`(min-width: 768px) and ${FULL_MOTION}`, () => {
      setupParallax();
    });
  }, document.body);

  const refreshAfterAssets = async () => {
    try {
      await document.fonts.ready;
      if (!disposed) ScrollTrigger.refresh();
    } catch {
      // La carga de fuentes no debe bloquear la página.
    }
  };
  void refreshAfterAssets();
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

  mm?.revert();
  mm = null;
  context?.revert();
  context = null;

  if (tickerUpdate) {
    gsap.ticker.remove(tickerUpdate);
    tickerUpdate = null;
  }

  lenis?.destroy();
  lenis = null;

  document.documentElement.classList.remove("has-motion", "js-ready", "scroll-locked");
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
