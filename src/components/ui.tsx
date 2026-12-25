import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon } from "./icons";

const variants = {
  primary: "bg-wine text-white hover:bg-ink",
  outline: "border-2 border-wine text-wine hover:bg-wine hover:text-white",
  light: "bg-white text-wine hover:bg-blush",
};
const buttonClass = (variant: keyof typeof variants) =>
  `group inline-flex min-h-[52px] items-center justify-center gap-3 px-7 text-small caps whitespace-nowrap transition-colors duration-300 ${variants[variant]}`;

const Arrow = () => <ArrowRightIcon className="transition-transform duration-300 ease-tide group-hover:translate-x-1" />;

type Variant = { variant?: keyof typeof variants; className?: string; children: ReactNode };

export const ButtonLink = ({ to, variant = "primary", className = "", children }: Variant & { to: string }) => (
  <Link to={to} className={`${buttonClass(variant)} ${className}`}>
    {children}
    <Arrow />
  </Link>
);

export const Button = ({ variant = "primary", className = "", children, arrow = true, ...rest }: Variant & { arrow?: boolean } & ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button type="button" {...rest} className={`${buttonClass(variant)} ${className}`}>
    {children}
    {arrow && <Arrow />}
  </button>
);

export const TextLink = ({ to, children, className = "text-wine" }: { to: string; children: ReactNode; className?: string }) => (
  <Link to={to} className={`group inline-flex min-h-6 items-center gap-2 font-semibold ${className}`}>
    <span className="underline decoration-1 underline-offset-[3px]">{children}</span>
    <Arrow />
  </Link>
);

export const Eyebrow = ({ numeral, children, light }: { numeral?: string; children: ReactNode; light?: boolean }) => (
  <p className={`flex items-center gap-3 ${light ? "text-rose" : "text-wine"}`}>
    {numeral && <span className="numeral">{numeral}</span>}
    <span className="text-small caps">{children}</span>
  </p>
);

/** Label and value rows divided by rules, as in the neighbourhood facts. */
export const FactRows = ({ rows, className = "" }: { rows: [string, string][]; className?: string }) => (
  <dl className={className}>
    {rows.map(([label, value]) => (
      <div key={label} className="flex items-start justify-between gap-6 border-t-2 border-wine/20 py-3.5">
        <dt className="text-small caps text-muted">{label}</dt>
        <dd className="text-right font-semibold">{value}</dd>
      </div>
    ))}
  </dl>
);

/** The quiet rule that rises and settles into a section edge. Invisible at rest. */
export const Waterline = ({ light }: { light?: boolean }) => (
  <svg viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-10 w-full overflow-visible ${light ? "text-rose" : "text-wine"}`}>
    <path
      data-waterline=""
      d="M0 0C120 -9 240 -9 360 0S600 9 720 0 960 -9 1080 0 1320 9 1440 0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      vectorEffect="non-scaling-stroke"
      opacity="0"
    />
  </svg>
);
