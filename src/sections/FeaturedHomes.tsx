import { HomeCard } from "../components/HomeCard";
import { RailArrows, RailList, useRail } from "../components/Rail";
import { ButtonLink, Eyebrow } from "../components/ui";
import { homes } from "../data/homes";

export function FeaturedHomes() {
  const rail = useRail();
  return (
    <section data-section="02" className="section-y bg-white">
      <div className="wrap">
        <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-5">
            <Eyebrow numeral="II.">Featured homes</Eyebrow>
            <h2 className="display-1">Homes for sale this month</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2 lg:gap-6">
            <RailArrows rail={rail} label="homes" className="max-lg:order-last" />
            <ButtonLink to="/buy" variant="outline" className="max-sm:px-4">
              View all 312 homes
            </ButtonLink>
          </div>
        </div>
        <div className="mt-10 lg:mt-14">
          <RailList rail={rail} reveal>
            {homes.slice(0, 8).map((home) => (
              <li key={home.slug} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-48px)/3)]">
                <HomeCard home={home} />
              </li>
            ))}
          </RailList>
        </div>
      </div>
    </section>
  );
}
