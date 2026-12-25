import type { ReactNode } from "react";

export type IconProps = { size?: number; className?: string };

/** Nucleo UI outline, 18px grid. */
export const Outline = ({ size = 18, className, children }: IconProps & { children: ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className ?? ""}`}>
    {children}
  </svg>
);

/** Nucleo social marks, 32px grid. */
export const Mark = ({ size = 22, className, d }: IconProps & { d: string }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" fillRule="evenodd" aria-hidden="true" className={`shrink-0 ${className ?? ""}`}>
    <path d={d} />
  </svg>
);
