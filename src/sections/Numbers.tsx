import { Waterline } from "../components/ui";

const numbers = [
  { value: "€412m", label: "in homes sold since 1998" },
  { value: "1,280", label: "families moved to Portugal" },
  { value: "18 days", label: "average time to an accepted offer" },
  { value: "4.9", label: "from 640 Google reviews" },
];

export function Numbers() {
  return (
    <section data-section="05" aria-label="Maré in numbers" className="relative bg-blush py-16 lg:py-24">
      <Waterline />
      <dl className="wrap grid grid-cols-2 gap-y-10 lg:flex lg:items-start lg:gap-0">
        {numbers.map((item) => (
          <div key={item.label} className="flex flex-col-reverse justify-end gap-2 border-wine/20 even:border-l-2 even:pl-6 sm:even:pl-8 lg:flex-1 lg:not-first:border-l-2 lg:not-first:pl-8">
            <dt className="max-w-[200px] text-body text-muted">{item.label}</dt>
            <dd data-count="" className="font-display text-[clamp(2.5rem,1.2rem+4.4vw,4rem)] leading-none font-semibold whitespace-nowrap text-wine">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
