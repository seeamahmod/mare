import { AdvisorCard } from "../components/AdvisorCard";
import { RailArrows, RailList, useRail } from "../components/Rail";
import { Eyebrow } from "../components/ui";
import { advisors } from "../data/advisors";

export function Advisors() {
  const rail = useRail();
  return (
    <section data-section="06" className="section-y bg-white">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-[760px] flex-col gap-5">
            <Eyebrow numeral="V.">Your advisors</Eyebrow>
            <h2 className="display-1">Local advisors who answer in your language</h2>
          </div>
          <div className="flex flex-col-reverse gap-6 lg:items-end desk:flex-row">
            <RailArrows rail={rail} label="advisors" />
            <p className="max-w-[340px] text-body text-muted">Each buyer works with one advisor from first call to keys, backed by our in-house lawyer and architect.</p>
          </div>
        </div>
        <div className="mt-10 lg:mt-14">
          <RailList rail={rail} reveal>
            {advisors.map((advisor) => (
              <li key={advisor.slug} className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-48px)/3)]">
                <AdvisorCard advisor={advisor} />
              </li>
            ))}
          </RailList>
        </div>
      </div>
    </section>
  );
}
