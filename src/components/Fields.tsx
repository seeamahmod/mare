import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { ChevronDownIcon } from "./icons";

type Common = { label: string; error?: string; className?: string };

function Shell({ id, label, error, className = "", children }: Common & { id: string; children: ReactNode }) {
  return (
    <div className={`flex min-w-0 flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-tiny caps text-muted">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-small text-[#b3261e]">
          {error}
        </p>
      )}
    </div>
  );
}

const describe = (id: string, error?: string) => ({ "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${id}-error` : undefined });

type Change = { value: string; onChange: (value: string) => void };

export function TextField({ label, error, className, value, onChange, ...rest }: Common & Change & Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value">) {
  const id = useId();
  return (
    <Shell id={id} label={label} error={error} className={className}>
      <input id={id} className="field" value={value} onChange={(event) => onChange(event.target.value)} {...describe(id, error)} {...rest} />
    </Shell>
  );
}

export function TextArea({ label, error, className, value, onChange, placeholder }: Common & Change & { placeholder?: string }) {
  const id = useId();
  return (
    <Shell id={id} label={label} error={error} className={className}>
      <textarea id={id} rows={4} className="field block h-32 resize-y" value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} {...describe(id, error)} />
    </Shell>
  );
}

export type Option = { value: string; label: string };
export const toOptions = (values: readonly string[]): Option[] => values.map((value) => ({ value, label: value }));

export function SelectField({ label, error, className, value, onChange, options }: Common & Change & { options: Option[] }) {
  const id = useId();
  return (
    <Shell id={id} label={label} error={error} className={className}>
      <span className="relative block">
        <select id={id} className="field appearance-none truncate pr-12 text-muted" value={value} onChange={(event) => onChange(event.target.value)} {...describe(id, error)}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-[18px] -translate-y-1/2 text-wine" size={12} />
      </span>
    </Shell>
  );
}

/** A row of radio buttons drawn as joined tabs. */
export function Choice<T extends string>({ legend, name, value, onChange, options }: { legend: string; name: string; value: T; onChange: (value: T) => void; options: { value: T; label: ReactNode }[] }) {
  return (
    <fieldset>
      <legend className="mb-2 text-tiny caps text-muted">{legend}</legend>
      <div className="flex border-2 border-line">
        {options.map((option) => (
          <label
            key={option.value}
            className="flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-2 px-4 py-3 text-center font-medium transition-colors has-checked:bg-wine has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-wine"
          >
            <input type="radio" name={name} className="sr-only" checked={value === option.value} onChange={() => onChange(option.value)} />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
