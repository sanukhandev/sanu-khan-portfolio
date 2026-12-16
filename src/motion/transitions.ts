import { animateElement, observeScrollProgress, observeViewport, type ScrollHandle } from "@zaakiyjs/motion";
import type { Locale } from "../data/types";

const EDITORIAL_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Subtle, fast page-route entrance transition on <main>.
 * Cancels cleanly if a second navigation occurs immediately.
 */
export function animateRouteEnter(mainEl: Element): void {
  if (prefersReducedMotion()) return;
  animateElement(mainEl, {
    keyframes: [
      { opacity: 0, transform: "translateY(10px)" },
      { opacity: 1, transform: "translateY(0px)" }
    ],
    duration: 240,
    easing: EDITORIAL_EASE,
    reducedMotion: "respect"
  });
}

/**
 * Directional LTR ↔ RTL locale-switch transition + subtle monochrome toast pill.
 */
export function animateLocaleSwitch(shellEl: Element, targetLocale: Locale): void {
  if (typeof document === "undefined") return;

  if (!prefersReducedMotion()) {
    const startX = targetLocale === "ar" ? -18 : 18;
    animateElement(shellEl, {
      keyframes: [
        { opacity: 0.35, transform: `translateX(${startX}px)` },
        { opacity: 1, transform: "translateX(0px)" }
      ],
      duration: 280,
      easing: EDITORIAL_EASE,
      reducedMotion: "respect"
    });
  }

  // Subtle ephemeral locale indicator pill
  const existing = document.getElementById("sk-locale-toast");
  if (existing) existing.remove();

  const pill = document.createElement("div");
  pill.id = "sk-locale-toast";
  pill.className = "sk-locale-toast";
  pill.setAttribute("role", "status");
  pill.setAttribute("aria-live", "polite");
  pill.textContent = targetLocale === "ar" ? "العربية · RTL" : "English · LTR";
  document.body.appendChild(pill);

  if (prefersReducedMotion()) {
    window.setTimeout(() => pill.remove(), 900);
    return;
  }

  animateElement(pill, {
    keyframes: [
      { opacity: 0, transform: "translate(-50%, -8px) scale(0.96)" },
      { opacity: 1, transform: "translate(-50%, 0px) scale(1)", offset: 0.18 },
      { opacity: 1, transform: "translate(-50%, 0px) scale(1)", offset: 0.8 },
      { opacity: 0, transform: "translate(-50%, -6px) scale(0.98)" }
    ],
    duration: 1050,
    easing: EDITORIAL_EASE,
    reducedMotion: "respect"
  });
  window.setTimeout(() => {
    pill.remove();
  }, 1100);
}

/**
 * Registers the monochrome scroll-progress hairline bar using @zaakiyjs/motion observeScrollProgress.
 */
export function registerScrollProgressBar(barEl: HTMLElement): () => void {
  if (typeof window === "undefined") return () => {};
  const handle = observeScrollProgress(document.documentElement, {
    onProgress: (progress) => {
      const clamped = Math.max(0, Math.min(1, progress));
      barEl.style.transform = `scaleX(${clamped})`;
    }
  });
  return () => {
    handle.dispose();
  };
}

/**
 * Choreographs subtle, creative Home page entrance + scroll-triggered reveals using @zaakiyjs/motion.
 * Disposes every IntersectionObserver cleanly on unmount.
 */
export function registerHomeAnimations(root: Element): () => void {
  if (typeof window === "undefined" || prefersReducedMotion()) {
    return () => {};
  }

  const handles: ScrollHandle[] = [];

  // 1. Hero staggered editorial entrance
  const heroItems = root.querySelectorAll(".sk-hero-anim");
  heroItems.forEach((el, idx) => {
    animateElement(el, {
      keyframes: [
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "translateY(0px)" }
      ],
      duration: 420,
      delay: idx * 65,
      easing: EDITORIAL_EASE,
      reducedMotion: "respect"
    });
  });

  // 2. Hero Figma baseline draw + illustration entrance
  const baseline = root.querySelector(".sk-hero-baseline");
  if (baseline) {
    animateElement(baseline, {
      keyframes: [
        { transform: "scaleX(0)", opacity: 0.4 },
        { transform: "scaleX(1)", opacity: 1 }
      ],
      duration: 620,
      delay: 140,
      easing: EDITORIAL_EASE,
      reducedMotion: "respect"
    });
  }

  const heroArt = root.querySelector(".sk-hero-art-wrap");
  if (heroArt) {
    animateElement(heroArt, {
      keyframes: [
        { opacity: 0, transform: "translateY(18px) scale(0.985)" },
        { opacity: 1, transform: "translateY(0px) scale(1)" }
      ],
      duration: 540,
      delay: 110,
      easing: EDITORIAL_EASE,
      reducedMotion: "respect"
    });
  }

  // 3. Scroll-triggered staggered reveals for cards, rows, and sections
  const revealGroups = root.querySelectorAll("[data-reveal-group]");
  revealGroups.forEach((group) => {
    const items = Array.from(group.querySelectorAll("[data-reveal-item]"));
    const targets = items.length > 0 ? items : [group];

    const handle = observeViewport(group, {
      threshold: 0.12,
      once: true,
      onEnter: () => {
        targets.forEach((el, idx) => {
          animateElement(el, {
            keyframes: [
              { opacity: 0, transform: "translateY(16px)" },
              { opacity: 1, transform: "translateY(0px)" }
            ],
            duration: 380,
            delay: Math.min(idx * 55, 300),
            easing: EDITORIAL_EASE,
            reducedMotion: "respect"
          });
        });
      }
    });
    handles.push(handle);
  });

  return () => {
    for (const h of handles) {
      h.dispose();
    }
  };
}
