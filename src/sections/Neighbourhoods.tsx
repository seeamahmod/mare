import { Link } from "react-router-dom";
import { Frame } from "../components/Img";
import { RailArrows, RailList, useRail } from "../components/Rail";
import { Eyebrow, FactRows, TextLink, Waterline } from "../components/ui";
import { neighbourhoods } from "../data/neighbourhoods";

const first = ["cascais", "comporta"];
const places = [...neighbourhoods.filter((place) => first.includes(place.slug)), ...neighbourhoods.filter((place) => !first.includes(place.slug))];

export function Neighbourhoods() {
  const rail = useRail();
  return (
    <section data-section="03" className="section-y relative bg-blush">
      <Waterline />
      <div className="wrap">
        <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-5">
            <Eyebrow numeral="III.">Neighbourhoods</Eyebrow>
            <h2 className="display-1">Where our buyers are moving</h2>
          </div>
          <RailArrows rail={rail} label="neighbourhoods" />
        </div>
        <div className="mt-12 lg:mt-20">
          {/* On desktop every view holds two places, one above the other. */}
          <RailList rail={rail} className="lg:grid lg:auto-cols-[100%] lg:grid-flow-col lg:grid-rows-2 lg:gap-y-20">
            {places.map((place, index) => (
              <li key={place.slug} className={`flex w-[86%] shrink-0 snap-start flex-col gap-8 sm:w-[64%] lg:w-auto lg:items-center lg:gap-20 ${index % 2 ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
                <Frame name={place.photo.image} alt={place.photo.alt} position={place.widePosition ?? place.photo.position} sizes="(min-width: 1366px) 760px, (min-width: 1024px) 52vw, 130vw" parallax={0.92} className="h-[280px] shrink-0 sm:h-[440px] lg:flex-1" />
                <div data-reveal="" className="flex flex-1 flex-col gap-7 lg:w-[400px] lg:flex-none desk:w-[480px]">
                  <h3 className="display-2">
                    <Link to={`/neighbourhoods/${place.slug}`} className="decoration-1 underline-offset-8 hover:underline">
                      {place.name}
                    </Link>
                  </h3>
                  <p className="text-lead text-muted">{place.intro}</p>
                  <FactRows rows={place.facts} className="max-lg:mt-auto" />
                  <TextLink to={`/buy?location=${place.name}`}>Homes in {place.name}</TextLink>
                </div>
              </li>
            ))}
          </RailList>
        </div>
      </div>
    </section>
  );
}
