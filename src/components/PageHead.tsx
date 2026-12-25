import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export type Crumb = { label: string; to: string };

export const Crumbs = ({ trail, current }: { trail: Crumb[]; current: string }) => (
  <nav aria-label="Breadcrumb">
    <ol className="flex flex-wrap items-center gap-x-2 text-small text-muted">
      {[{ label: "Home", to: "/" }, ...trail].map((crumb) => (
        <li key={crumb.to} className="flex items-center gap-2">
          <Link to={crumb.to} className="inline-block py-1 underline-offset-4 hover:text-wine hover:underline">
            {crumb.label}
          </Link>
          <span aria-hidden="true">/</span>
        </li>
      ))}
      <li aria-current="page" className="py-1 text-ink">
        {current}
      </li>
    </ol>
  </nav>
);

type Props = { title: string; current: string; trail?: Crumb[]; intro?: ReactNode; children?: ReactNode };

/** Opening block of the index pages: breadcrumb, one h1 and a short introduction beside it. */
export const PageHead = ({ title, current, trail = [], intro, children }: Props) => (
  <header className="wrap pt-6 pb-10 lg:pt-8 lg:pb-14">
    <Crumbs trail={trail} current={current} />
    <div className="mt-8 flex flex-col justify-between gap-6 lg:mt-12 lg:flex-row lg:items-end lg:gap-20">
      <h1 className="display-1 max-w-[820px] text-balance">{title}</h1>
      {intro && <p className="max-w-[420px] text-lead text-muted">{intro}</p>}
    </div>
    {children}
  </header>
);
