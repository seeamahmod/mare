import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { agency, mainNav } from "../data/agency";
import { MenuIcon } from "./icons";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { ButtonLink } from "./ui";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lifted, setLifted] = useState(false);
  const { pathname } = useLocation();
  const toggle = useRef<HTMLButtonElement>(null);

  // Steps aside while you read down, comes back as soon as you scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 160);
      setLifted(y > 24);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setHidden(false);
  }, [pathname]);

  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 bg-white transition-[transform,opacity,box-shadow] duration-500 ease-tide focus-within:translate-y-0 focus-within:opacity-100 ${hidden ? "-translate-y-full opacity-0" : ""} ${lifted ? "shadow-[0_1px_0_var(--color-line)]" : ""}`}
      >
        <div className="wrap">
          <div className={`flex items-center justify-between transition-[padding] duration-500 ease-tide ${lifted ? "py-3 lg:py-4" : "py-3 lg:py-7"}`}>
            <Logo />
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex gap-7 desk:gap-9">
                {mainNav.map((item) => (
                  <li key={item.to}>
                    <NavLink to={item.to} className="block font-medium underline-offset-8 hover:underline aria-[current=page]:underline">
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center gap-6">
              <a href={agency.phoneHref} className="hidden font-semibold whitespace-nowrap hover:text-wine desk:block">
                {agency.phone}
              </a>
              <ButtonLink to="/book-a-viewing" className="max-lg:hidden">
                Book a viewing
              </ButtonLink>
              <button ref={toggle} type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="flex size-12 items-center justify-center bg-wine text-white lg:hidden">
                <MenuIcon size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>
      {open && <MobileMenu onClose={close} onNavigate={() => setOpen(false)} />}
    </>
  );
}
