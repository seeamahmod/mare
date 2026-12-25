import { Link } from "react-router-dom";
import { Frame } from "../components/Img";
import { Eyebrow, FactRows, TextLink, Waterline } from "../components/ui";
import { findNeighbourhood } from "../data/neighbourhoods";

const rows = [findNeighbourhood("cascais")!, findNeighbourhood("comporta")!];

export function Neighbourhoods() {
  return (
    <section data-section="03" className="section-y relative bg-blush">
      <Waterline />
      <div className="wrap">
        <div className="flex flex-col gap-5">
          <Eyebrow numeral="III.">Neighbourhoods</Eyebrow>
          <h2 className="display-1">Where our buyers are moving</h2>
        </div>
        <div className="mt-12 flex flex-col gap-16 lg:mt-20 lg:gap-20">
          {rows.map((place, index) => (
            <article key={place.slug} className={`flex flex-col gap-8 lg:items-center lg:gap-20 ${index % 2 ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
              <Frame name={place.photo.image} alt={place.photo.alt} sizes="(min-width: 1366px) 760px, (min-width: 1024px) 52vw, 100vw" parallax={0.92} className="h-[280px] sm:h-[440px] lg:flex-1" />
              <div data-reveal="" className="flex flex-col gap-7 lg:w-[400px] desk:w-[480px]">
                <h3 className="display-2">
                  <Link to={`/neighbourhoods/${place.slug}`} className="decoration-1 underline-offset-8 hover:underline">
                    {place.name}
                  </Link>
                </h3>
                <p className="text-lead text-muted">{place.intro}</p>
                <FactRows rows={place.facts} />
                <TextLink to={`/buy?location=${place.name}`}>Homes in {place.name}</TextLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
