import { useId, useState } from "react";
import { formatPrice } from "../data/homes";
import { purchaseCosts } from "../lib/purchase-costs";
import { Choice } from "./Fields";

const limits = { min: 100000, max: 5000000, step: 10000 };
const digits = (value: string) => Number(value.replace(/\D/g, "").slice(0, 9));

export function CostEstimator() {
  const id = useId();
  const [price, setPrice] = useState(650000);
  const [mortgage, setMortgage] = useState(0);
  const [resident, setResident] = useState<"no" | "yes">("no");
  const [use, setUse] = useState<"main" | "second">("main");
  const loan = Math.min(mortgage, price);
  const costs = purchaseCosts({ price, mortgage: loan, resident: resident === "yes", mainHome: use === "main" });
  const tooLow = price < limits.min;

  const rows: [string, number][] = [
    ["Price of the home", price],
    ["IMT, transfer tax", costs.imt],
    ["Stamp duty, 0.8%", costs.stampDuty],
    ["Stamp duty on the mortgage, 0.6%", costs.mortgageDuty],
  ];

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] bg-white lg:grid-cols-2">
      <form onSubmit={(event) => event.preventDefault()} aria-label="Your purchase" className="flex flex-col gap-8 p-6 sm:p-12">
        <div className="flex flex-col gap-3">
          <label htmlFor={`${id}-price`} className="text-tiny caps text-muted">Price of the home</label>
          <input id={`${id}-price`} inputMode="numeric" className="field font-display text-[32px]! leading-none font-semibold text-wine!" value={formatPrice(price)} onChange={(event) => setPrice(digits(event.target.value))} aria-describedby={`${id}-hint`} />
          <input type="range" aria-label="Price of the home, slider" {...limits} value={Math.min(Math.max(price, limits.min), limits.max)} onChange={(event) => setPrice(Number(event.target.value))} className="h-6 w-full accent-wine" />
          <p id={`${id}-hint`} className="text-small text-muted">{tooLow ? "Enter a price of €100,000 or more." : "Type a price or drag the slider."}</p>
        </div>
        <Choice legend="Are you tax resident in Portugal?" name="resident" value={resident} onChange={setResident} options={[{ value: "no", label: "No" }, { value: "yes", label: "Yes" }]} />
        <Choice legend="How will you use the home?" name="use" value={use} onChange={setUse} options={[{ value: "main", label: "Main home" }, { value: "second", label: "Second home" }]} />
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-loan`} className="text-tiny caps text-muted">Mortgage, if any</label>
          <input id={`${id}-loan`} inputMode="numeric" className="field" value={formatPrice(mortgage)} onChange={(event) => setMortgage(digits(event.target.value))} />
          {mortgage > price && <p className="text-small text-muted">We count a mortgage up to the price of the home.</p>}
        </div>
      </form>
      <div className="flex flex-col justify-between gap-8 bg-wine p-6 text-white sm:p-12">
        <div>
          <h3 className="text-tiny caps text-rose">Estimate only</h3>
          <dl className="mt-4">
            {rows.map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-4 border-b-2 border-white/20 py-4">
                <dt className="text-rose">{label}</dt>
                <dd className="font-semibold tabular-nums">{formatPrice(value)}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8" aria-live="polite">
            <p className="text-tiny caps text-rose">Price plus taxes</p>
            <p className="mt-2 font-display text-[clamp(2.5rem,1.6rem+3vw,4rem)] leading-none font-semibold">{formatPrice(costs.total)}</p>
            <p className="mt-3 text-rose">
              Taxes come to {formatPrice(costs.taxes)}
              {price > 0 && `, or ${((costs.taxes / price) * 100).toFixed(1)}% of the price`}.
            </p>
          </div>
        </div>
        {costs.possibleRefund > 0 && (
          <p className="border-l-2 border-rose pl-4 text-small leading-[1.6]">
            If you become tax resident within two years, the flat rate may not apply to you. Ask a tax adviser how to claim it. On these numbers the difference is about {formatPrice(costs.possibleRefund)}.
          </p>
        )}
      </div>
    </div>
  );
}

export const estimatorAssumptions = [
  "It uses the 2026 IMT tables for homes in mainland Portugal. Madeira and the Azores have their own, and the tables are usually updated each January.",
  "It assumes the price is higher than the tax value of the home. Tax is charged on whichever is higher.",
  "Buyers who are not tax resident are shown the flat 7.5% IMT rate that applies since May 2026, without exceptions.",
  "It leaves out the exemption for first-time buyers aged 35 or under, and every fee that is not a tax: notary, registration, lawyer, bank and survey.",
];
