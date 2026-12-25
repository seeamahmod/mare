import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { metaFor } from "../data/seo";
import { useLenis, useScrollFx } from "../lib/motion";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function Layout() {
  const root = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  const { pathname, hash } = useLocation();
  const lenis = useLenis();
  useScrollFx(root, pathname);

  // Built pages carry the right head already. Later navigation has to update it.
  useEffect(() => {
    const meta = metaFor(pathname);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", location.origin + pathname);
  }, [pathname]);

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
    if (!firstRender.current && !target) document.getElementById("main")?.focus({ preventScroll: true });
    firstRender.current = false;
  }, [pathname, hash, lenis]);

  return (
    <div ref={root}>
      <a href="#main" className="fixed top-3 left-3 z-50 -translate-y-24 bg-ink px-5 py-3 font-semibold text-white focus:translate-y-0">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="pt-[76px] outline-none lg:pt-[108px]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
