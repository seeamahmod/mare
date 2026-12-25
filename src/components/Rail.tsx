import { useCallback, useEffect, useId, useRef, useState, type ReactNode, type RefObject } from "react";
import { prefersReducedMotion } from "../lib/motion";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

export type RailControl = { id: string; list: RefObject<HTMLUListElement | null>; atStart: boolean; atEnd: boolean; move: (by: 1 | -1) => void };

/** Visible part of the rail without its padding, and the cards measured from there. */
function measure(list: HTMLUListElement) {
  const style = getComputedStyle(list);
  const from = list.getBoundingClientRect().left + parseFloat(style.paddingLeft);
  const width = list.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  const cards = Array.from(list.children, (card) => {
    const box = card.getBoundingClientRect();
    return { left: box.left - from, right: box.right - from };
  });
  return { width, gap: parseFloat(style.columnGap) || 0, cards };
}

/** State for a swipeable row of cards with previous and next buttons. */
export function useRail(): RailControl {
  const id = useId();
  const list = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ atStart: true, atEnd: false });

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const update = () => {
      const atStart = el.scrollLeft < 4;
      const atEnd = el.scrollLeft > el.scrollWidth - el.clientWidth - 4;
      setEdge((now) => (now.atStart === atStart && now.atEnd === atEnd ? now : { atStart, atEnd }));
    };
    update();
    const resized = new ResizeObserver(update);
    resized.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      resized.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);

  // Next brings in the first card that is not fully visible, previous goes one view back.
  const move = useCallback((by: 1 | -1) => {
    const el = list.current;
    if (!el) return;
    const { width, gap, cards } = measure(el);
    const target = by === 1 ? cards.find((card) => card.right > width + 2) : cards.find((card) => card.left >= -width - gap - 2);
    if (target) el.scrollBy({ left: target.left, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, []);

  return { id, list, ...edge, move };
}

const arrowClass =
  "flex size-[52px] items-center justify-center border-2 border-wine text-wine transition-colors duration-300 not-aria-disabled:hover:bg-wine not-aria-disabled:hover:text-white aria-disabled:cursor-default aria-disabled:border-wine/25 aria-disabled:text-wine/40";

/** The buttons stay focusable at the ends, so keyboard users do not lose their place. */
export const RailArrows = ({ rail, label, className = "" }: { rail: RailControl; label: string; className?: string }) => (
  <div role="group" aria-label={`Browse ${label}`} className={`flex shrink-0 gap-2 ${className}`}>
    <button type="button" aria-label={`Previous ${label}`} aria-controls={rail.id} aria-disabled={rail.atStart} onClick={() => rail.move(-1)} className={arrowClass}>
      <ArrowLeftIcon />
    </button>
    <button type="button" aria-label={`Next ${label}`} aria-controls={rail.id} aria-disabled={rail.atEnd} onClick={() => rail.move(1)} className={arrowClass}>
      <ArrowRightIcon />
    </button>
  </div>
);

/** Runs to the screen edge on small screens. The small desktop padding only leaves room for focus outlines. */
export const RailList = ({ rail, className = "", reveal, children }: { rail: RailControl; className?: string; reveal?: boolean; children: ReactNode }) => (
  <ul
    ref={rail.list}
    id={rail.id}
    data-reveal={reveal ? "children" : undefined}
    className={`rail -mx-5 -my-1.5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto overflow-y-hidden px-5 py-1.5 md:-mx-8 md:scroll-px-8 md:px-8 lg:-mx-1.5 lg:scroll-px-1.5 lg:gap-x-6 lg:px-1.5 ${className}`}
  >
    {children}
  </ul>
);
