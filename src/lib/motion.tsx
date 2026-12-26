import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

/** Smooth scroll, driven by the GSAP ticker so ScrollTrigger and the page never drift apart. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const instance = new Lenis({ duration: 1.1, touchMultiplier: 1.4 });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

const all = (root: HTMLElement, selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));
const startsOnScreen = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY < window.innerHeight;

/** data-parallax-img="0.92": the photo drifts inside its frame (Figma [parallax n]). */
function parallaxImages(root: HTMLElement) {
  for (const frame of all(root, "[data-parallax-img]")) {
    const img = frame.querySelector("img");
    if (!img) continue;
    const travel = () => Math.round((1 - Number(frame.dataset.parallaxImg)) * frame.offsetHeight * 0.3);
    const resize = () => gsap.set(img, { top: -travel(), height: frame.offsetHeight + travel() * 2 });
    resize();
    gsap.fromTo(
      img,
      { y: () => -travel() },
      { y: travel, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true, onRefreshInit: resize } },
    );
  }
}

/** data-parallax="1.12": the element itself drifts up a little faster than the page. */
function parallaxElements(root: HTMLElement) {
  for (const el of all(root, "[data-parallax]")) {
    const distance = (Number(el.dataset.parallax) - 1) * 500;
    gsap.fromTo(el, { y: 0 }, { y: -distance, ease: "none", scrollTrigger: { trigger: el, start: startsOnScreen(el) ? 0 : "top bottom", end: "bottom top", scrub: true } });
  }
}

/** data-reveal: a short rise on enter. Anything already on screen is left alone. */
function reveals(root: HTMLElement) {
  for (const el of all(root, "[data-reveal]")) {
    if (startsOnScreen(el)) continue;
    const targets = el.dataset.reveal === "children" ? Array.from(el.children) : el;
    gsap.from(targets, { y: 28, opacity: 0, duration: 0.9, stagger: 0.09, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
  }
}

/** data-count: the number in the text counts up from zero (Figma [count-up]). */
function counters(root: HTMLElement) {
  for (const el of all(root, "[data-count]")) {
    const text = el.textContent ?? "";
    const match = text.match(/[\d,]+(?:\.\d+)?/);
    if (!match) continue;
    const decimals = match[0].split(".")[1]?.length ?? 0;
    const state = { value: 0 };
    const write = () => {
      const digits = state.value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
      el.textContent = text.replace(match[0], digits);
    };
    gsap.to(state, {
      value: Number(match[0].replace(/,/g, "")),
      duration: 1.6,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
      onUpdate: write,
      onComplete: () => void (el.textContent = text),
    });
  }
}

/** data-waterline: a thin wave rises to the section edge, flattens and settles into it. */
function waterlines(root: HTMLElement) {
  for (const el of all(root, "[data-waterline]")) {
    const timeline = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 96%", end: "top 45%", scrub: 0.6 } });
    timeline
      .fromTo(el, { y: 34, scaleY: 1, opacity: 0 }, { y: 12, scaleY: 0.7, opacity: 0.4, duration: 0.45, ease: "none" })
      .to(el, { y: 0, scaleY: 0, opacity: 0.4, duration: 0.4, ease: "sine.out" })
      .to(el, { opacity: 0, duration: 0.15, ease: "none" });
  }
}

/** data-tide-list: the mark on a tide gauge moves down beside the list and each step lights up as it passes. */
function tideLists(root: HTMLElement) {
  for (const list of all(root, "[data-tide-list]")) {
    const [gauge] = all(list, "[data-tide-gauge]");
    const [mark] = all(list, "[data-tide-mark]");
    const [water] = all(list, "[data-tide-level]");
    const steps = all(list, "[data-tide-step]");
    if (!gauge || !mark || !water) continue;
    const update = (progress: number) => {
      const level = progress * list.offsetHeight;
      gsap.set(mark, { y: level });
      gsap.set(water, { scaleY: progress });
      gauge.style.opacity = progress > 0 && progress < 1 ? "1" : "0";
      for (const step of steps) step.style.opacity = step.offsetTop <= level ? "1" : "0.45";
    };
    ScrollTrigger.create({ trigger: list, start: "top 72%", end: "bottom 62%", onUpdate: (self) => update(self.progress), onRefresh: (self) => update(self.progress) });
  }
}

/** Wires every data-attribute effect inside `root`. Runs again when the route changes. */
export function useScrollFx(rootRef: RefObject<HTMLElement | null>, key: string) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    let context: gsap.Context | undefined;
    let cancelled = false;

    document.fonts.ready.then(() => {
      if (cancelled) return;
      context = gsap.context(() => {
        parallaxImages(root);
        parallaxElements(root);
        reveals(root);
        counters(root);
        waterlines(root);
        tideLists(root);
      }, root);
    });

    // Filters, accordions and forms change the page height, which moves every trigger below them.
    let timer = 0;
    const resized = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    resized.observe(root);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      resized.disconnect();
      context?.revert();
      all(root, "[data-tide-step]").forEach((step) => step.style.removeProperty("opacity"));
    };
  }, [rootRef, key]);
}
