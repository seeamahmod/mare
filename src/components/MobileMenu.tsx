import { useEffect, useRef, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { agency, mainNav } from "../data/agency";
import { useLenis } from "../lib/motion";
import { CloseIcon, EnvelopeIcon, PhoneIcon } from "./icons";
import { Logo } from "./Logo";
import { ButtonLink } from "./ui";

const extra = [
  { label: "New developments", to: "/new-developments" },
  { label: "Buying guide", to: "/buying-guide" },
  { label: "Advisors", to: "/advisors" },
  { label: "About us", to: "/about" },
];

export function MobileMenu({ onClose, onNavigate }: { onClose: () => void; onNavigate: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    closeButton.current?.focus();
    const { style } = document.documentElement;
    style.overflow = "hidden";
    lenis?.stop();
    const desktop = window.matchMedia("(min-width: 1024px)");
    desktop.addEventListener("change", onNavigate);
    return () => {
      style.overflow = "";
      lenis?.start();
      desktop.removeEventListener("change", onNavigate);
    };
  }, [lenis, onNavigate]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") return onClose();
    if (event.key !== "Tab" || !panel.current) return;
    const items = panel.current.querySelectorAll<HTMLElement>("a, button");
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div ref={panel} role="dialog" aria-modal="true" aria-label="Menu" onKeyDown={onKeyDown} data-lenis-prevent="" className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-wine text-white lg:hidden">
      <div className="wrap flex min-h-full flex-col gap-10 py-3 pb-8">
        <div className="flex items-center justify-between">
          <Logo light onClick={onNavigate} />
          <button ref={closeButton} type="button" aria-label="Close menu" onClick={onClose} className="flex size-12 items-center justify-center bg-white text-wine">
            <CloseIcon size={20} />
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul>
            {mainNav.map((item) => (
              <li key={item.to} className="border-t-2 border-white/20 last:border-b-2">
                <Link to={item.to} onClick={onNavigate} className="block py-4 font-display text-[34px] leading-none font-medium">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 grid grid-cols-2 gap-x-4">
            {extra.map((item) => (
              <li key={item.to}>
                <Link to={item.to} onClick={onNavigate} className="flex min-h-11 items-center text-rose">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto flex flex-col gap-3">
          <a href={agency.phoneHref} className="flex min-h-11 items-center gap-3">
            <PhoneIcon /> {agency.phone}
          </a>
          <a href={agency.emailHref} className="flex min-h-11 items-center gap-3">
            <EnvelopeIcon /> {agency.email}
          </a>
          <ButtonLink to="/book-a-viewing" variant="light" className="w-full">
            Book a viewing
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
