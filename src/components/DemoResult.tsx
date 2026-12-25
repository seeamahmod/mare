import { useEffect, useRef, type ReactNode } from "react";
import { CheckIcon } from "./icons";
import { Button } from "./ui";

/** What a visitor sees after a valid form. It never pretends that anything was sent. */
export function DemoResult({ title, children, onReset, resetLabel = "Start again" }: { title: string; children: ReactNode; onReset: () => void; resetLabel?: string }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  return (
    <div role="status" className="flex flex-col items-start gap-5">
      <span className="arch flex h-16 w-12 items-center justify-center bg-wine text-white">
        <CheckIcon />
      </span>
      <h3 ref={heading} tabIndex={-1} className="title-lg outline-none">
        {title}
      </h3>
      <div className="flex flex-col gap-3 text-muted">{children}</div>
      <p className="border-l-2 border-wine pl-4 font-medium">Demo form: nothing was sent or saved. Maré is a concept, not a real agency.</p>
      <Button variant="outline" arrow={false} onClick={onReset}>
        {resetLabel}
      </Button>
    </div>
  );
}
