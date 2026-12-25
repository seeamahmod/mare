import { Link } from "react-router-dom";
import { Frame } from "../components/Img";
import { PageHead } from "../components/PageHead";
import { ButtonLink } from "../components/ui";
import { homesIn } from "../data/homes";
import { neighbourhoods, priceNote } from "../data/neighbourhoods";

const columns = ["Average price", "To the city or airport", "Best for", "Homes on show"];

export const NeighbourhoodsPage = () => (
  <>
    <PageHead title="Eight places, eight ways of living by the water" current="Neighbourhoods" intro="City, bay, surf, dunes or hills. Start with how you want an ordinary week to feel, then look at houses." />
    <section aria-label="Our areas" className="wrap">
      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
        {neighbourhoods.map((place, index) => (
          <li key={place.slug} className={`group relative flex flex-col gap-5 ${index % 2 ? "lg:pt-16" : ""}`}>
            <Frame name={place.photo.image} alt={place.photo.alt} position={place.photo.position} sizes="(min-width: 640px) 700px, 420px" eager={index < 2} className="arch h-[240px] sm:h-[440px]" />
            <h2 className="display-2">
              <Link to={`/neighbourhoods/${place.slug}`} className="decoration-1 underline-offset-8 group-hover:underline after:absolute after:inset-0">
                {place.name}
              </Link>
            </h2>
            <p className="hidden text-body text-muted sm:block">{place.intro}</p>
          </li>
        ))}
      </ul>
    </section>
    <section aria-labelledby="compare" className="section-y">
      <div className="wrap">
        <h2 id="compare" className="display-2">
          Side by side
        </h2>
        <div role="region" aria-labelledby="compare" tabIndex={0} className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead>
              <tr className="border-b-2 border-wine">
                <th scope="col" className="py-4 pr-6 text-tiny caps text-muted">Area</th>
                {columns.map((column) => (
                  <th key={column} scope="col" className="py-4 pr-6 text-tiny caps text-muted">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {neighbourhoods.map((place) => (
                <tr key={place.slug} className="border-b-2 border-line">
                  <th scope="row" className="title-md py-5 pr-6">{place.name}</th>
                  {place.facts.map(([label, value]) => (
                    <td key={label} className="py-5 pr-6 font-medium">{value}</td>
                  ))}
                  <td className="py-5 whitespace-nowrap">
                    <Link to={`/buy?location=${place.name}`} className="inline-block py-1 font-semibold text-wine underline underline-offset-4">
                      {homesIn(place.name).length} homes
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-small text-muted">{priceNote}</p>
      </div>
    </section>
    <section aria-labelledby="unsure" className="bg-blush">
      <div className="wrap">
        <div className="flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-center lg:py-20">
          <h2 id="unsure" className="display-2 max-w-[700px]">Not sure yet? Spend a day with us and see two of them.</h2>
          <ButtonLink to="/contact?topic=buying">Plan a day</ButtonLink>
        </div>
      </div>
    </section>
  </>
);
