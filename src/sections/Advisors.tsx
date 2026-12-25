import { AdvisorCard } from "../components/AdvisorCard";
import { Eyebrow } from "../components/ui";
import { advisors } from "../data/advisors";

export function Advisors() {
  return (
    <section data-section="06" className="section-y bg-white">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-[760px] flex-col gap-5">
            <Eyebrow numeral="V.">Your advisors</Eyebrow>
            <h2 className="display-1">Local advisors who answer in your language</h2>
          </div>
          <p className="max-w-[340px] text-body text-muted">Each buyer works with one advisor from first call to keys, backed by our in-house lawyer and architect.</p>
        </div>
        <ul data-reveal="children" className="rail -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 md:-mx-8 md:scroll-px-8 md:px-8 lg:mx-0 lg:mt-14 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0">
          {advisors.map((advisor) => (
            <li key={advisor.slug} className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-auto">
              <AdvisorCard advisor={advisor} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
