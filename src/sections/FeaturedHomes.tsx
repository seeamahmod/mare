import { HomeCard } from "../components/HomeCard";
import { ButtonLink, Eyebrow } from "../components/ui";
import { homes } from "../data/homes";

export function FeaturedHomes() {
  return (
    <section data-section="02" className="section-y bg-white">
      <div className="wrap">
        <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-5">
            <Eyebrow numeral="II.">Featured homes</Eyebrow>
            <h2 className="display-1">Homes for sale this month</h2>
          </div>
          <ButtonLink to="/buy" variant="outline">
            View all 312 homes
          </ButtonLink>
        </div>
        <ul data-reveal="children" className="rail -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 md:-mx-8 md:scroll-px-8 md:px-8 lg:mx-0 lg:mt-14 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0">
          {homes.slice(0, 3).map((home) => (
            <li key={home.slug} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-auto">
              <HomeCard home={home} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
