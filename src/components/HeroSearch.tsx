import { Fragment, useId, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { budgets, homeTypes, locations } from "../data/homes";
import { toOptions, type Option } from "./Fields";
import { ChevronDownIcon } from "./icons";
import { Button } from "./ui";

const fields: { key: "location" | "type" | "budget"; label: string; options: Option[] }[] = [
  { key: "location", label: "Location", options: [{ value: "any", label: "Anywhere" }, ...toOptions(locations)] },
  { key: "type", label: "Type", options: [{ value: "any", label: "Any type" }, ...toOptions(homeTypes)] },
  { key: "budget", label: "Budget", options: budgets },
];

export function HeroSearch() {
  const id = useId();
  const navigate = useNavigate();
  const [choice, setChoice] = useState({ location: "Cascais", type: "Villa", budget: "1m-3m" });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const query = new URLSearchParams(Object.entries(choice).filter(([, value]) => value !== "any"));
    navigate(`/buy${query.size ? `?${query}` : ""}`);
  };

  return (
    <form onSubmit={submit} role="search" aria-label="Homes for sale" className="flex w-full max-w-[580px] flex-col border-2 border-line bg-white p-2.5 shadow-[0_16px_40px_rgb(74_28_36/0.08)] sm:flex-row sm:items-center">
      {fields.map((field, index) => (
        <Fragment key={field.key}>
          {index > 0 && <span className="h-0.5 w-full bg-line sm:h-9 sm:w-0.5" />}
          <div className="relative flex min-w-0 flex-1 flex-col gap-0.5 px-4 py-3 sm:py-1">
            <label htmlFor={`${id}-${field.key}`} className="text-tiny caps text-muted">
              {field.label}
            </label>
            <select
              id={`${id}-${field.key}`}
              value={choice[field.key]}
              onChange={(event) => setChoice({ ...choice, [field.key]: event.target.value })}
              className="-mx-4 -mt-7 -mb-1 w-[calc(100%+32px)] appearance-none truncate bg-transparent pt-7 pr-7 pb-1 pl-4 font-semibold text-ink outline-offset-0"
            >
              {field.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDownIcon size={12} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-wine sm:right-3" />
          </div>
        </Fragment>
      ))}
      <Button type="submit" className="max-sm:mt-2">
        Search
      </Button>
    </form>
  );
}
