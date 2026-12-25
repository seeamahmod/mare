import { useSearchParams } from "react-router-dom";
import { SelectField, toOptions } from "../components/Fields";
import { HomeGrid } from "../components/HomeGrid";
import { PageHead } from "../components/PageHead";
import { Button, ButtonLink } from "../components/ui";
import { budgets, defaultFilters, filterHomes, homes, homeTypes, locations, sorts, type HomeFilters } from "../data/homes";
import { useHydrated } from "../lib/hooks";

const selects: { key: keyof HomeFilters; label: string; options: { value: string; label: string }[] }[] = [
  { key: "location", label: "Location", options: [{ value: "any", label: "Anywhere" }, ...toOptions(locations)] },
  { key: "type", label: "Type", options: [{ value: "any", label: "Any type" }, ...toOptions(homeTypes)] },
  { key: "budget", label: "Budget", options: budgets },
  { key: "beds", label: "Bedrooms", options: [{ value: "any", label: "Any" }, ...["2", "3", "4", "5"].map((value) => ({ value, label: `${value} or more` }))] },
  { key: "sort", label: "Sort by", options: sorts },
];

/** Unknown values in the address are ignored instead of emptying the page. */
function readFilters(params: URLSearchParams): HomeFilters {
  const filters = { ...defaultFilters };
  for (const { key, options } of selects) {
    const value = params.get(key);
    if (value && options.some((option) => option.value === value)) filters[key] = value;
  }
  return filters;
}

export function BuyPage() {
  const [params, setParams] = useSearchParams();
  const hydrated = useHydrated();
  const filters = hydrated ? readFilters(params) : defaultFilters;
  const results = filterHomes(filters);
  const filtered = selects.some(({ key }) => key !== "sort" && filters[key] !== "any");

  // The closing card widens to fill the gap at the end of the grid.
  const tail = `${results.length % 2 ? "" : "sm:col-span-2"} ${results.length % 3 === 1 ? "lg:col-span-2" : "lg:col-span-1"}`;

  const change = (key: keyof HomeFilters, value: string) => {
    const next = { ...filters, [key]: value };
    const entries = Object.entries(next).filter(([name, choice]) => choice !== defaultFilters[name as keyof HomeFilters]);
    setParams(new URLSearchParams(entries), { replace: true, preventScrollReset: true });
  };
  const reset = () => setParams({}, { replace: true });

  return (
    <>
      <PageHead title="Homes for sale from Lisbon to Comporta" current="Buy" intro={`A selection of our 312 homes. These ${homes.length} are on show here, and an advisor can share the rest in a private shortlist.`} />
      <section aria-label="Homes" className="section-b">
        <div className="border-y-2 border-line bg-blush/60">
          <form onSubmit={(event) => event.preventDefault()} aria-label="Filter homes" className="wrap">
            <div className="grid grid-cols-2 gap-4 py-6 md:grid-cols-3 lg:grid-cols-5">
              {selects.map(({ key, label, options }) => (
                <SelectField key={key} label={label} options={options} value={filters[key]} onChange={(value) => change(key, value)} className={key === "sort" ? "max-md:col-span-2" : ""} />
              ))}
            </div>
          </form>
        </div>
        <div className="wrap">
          <div className="flex min-h-12 flex-wrap items-center justify-between gap-4 py-8">
            <p role="status" className="font-semibold">
              {results.length === homes.length ? `Showing all ${homes.length} homes in this selection` : `${results.length} of ${homes.length} homes in this selection ${results.length === 1 ? "matches" : "match"}`}
            </p>
            {filtered && results.length > 0 && (
              <button type="button" onClick={reset} className="min-h-11 font-semibold text-wine underline underline-offset-4">
                Clear filters
              </button>
            )}
          </div>
          {results.length > 0 ? (
            <HomeGrid homes={results} level="h2">
              <li className={`flex flex-col justify-between gap-10 bg-wine p-8 text-white sm:min-h-[420px] lg:p-10 ${tail}`}>
                <h2 className="display-2">Not here yet?</h2>
                <div className="flex flex-col items-start gap-7">
                  <p className="max-w-[520px] text-body text-rose">Many of our homes are never advertised. Tell us the street, the light and the budget, and we will look through the private list.</p>
                  <ButtonLink to="/contact?topic=buying" variant="light">
                    Ask an advisor
                  </ButtonLink>
                </div>
              </li>
            </HomeGrid>
          ) : (
            <div className="flex flex-col items-center gap-6 bg-blush px-6 py-20 text-center">
              <h2 className="display-2">Nothing at this tide</h2>
              <p className="max-w-[460px] text-lead text-muted">No home in this selection matches every filter. Widen the budget or the area, or ask us to search the homes we do not advertise.</p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button onClick={reset} arrow={false}>
                  Clear filters
                </Button>
                <ButtonLink to="/contact?topic=buying" variant="outline">
                  Ask an advisor
                </ButtonLink>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
