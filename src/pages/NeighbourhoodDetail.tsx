import { Link, useParams } from "react-router-dom";
import { AdvisorStrip } from "../components/AdvisorStrip";
import { HomeGrid } from "../components/HomeGrid";
import { Frame } from "../components/Img";
import { Crumbs } from "../components/PageHead";
import { ButtonLink, FactRows, Waterline } from "../components/ui";
import { findAdvisor } from "../data/advisors";
import { homesIn } from "../data/homes";
import { findNeighbourhood, neighbourhoods, priceNote } from "../data/neighbourhoods";
import { NotFound } from "./NotFound";

export function NeighbourhoodDetail() {
  const place = findNeighbourhood(useParams().slug);
  if (!place) return <NotFound />;
  const homes = homesIn(place.name);

  return (
    <>
      <div className="wrap pt-6 lg:pt-8">
        <Crumbs trail={[{ label: "Neighbourhoods", to: "/neighbourhoods" }]} current={place.name} />
        <header className="mt-8 grid items-end gap-10 pb-16 lg:mt-10 lg:grid-cols-[1fr_440px] lg:gap-20 lg:pb-24 desk:grid-cols-[1fr_560px]">
          <div className="flex flex-col gap-8">
            <h1 className="display-hero">
              {place.name}
              <span className="mt-3 block font-sans text-lead font-medium tracking-normal text-wine">Homes and daily life</span>
            </h1>
            <p className="max-w-[560px] text-lead text-muted">{place.lede}</p>
            <FactRows rows={place.facts} className="max-w-[560px]" />
            <p className="max-w-[560px] text-small text-muted">{priceNote}</p>
          </div>
          <Frame name={place.photo.image} alt={place.photo.alt} position={place.photo.position} priority sizes="(min-width: 1024px) 960px, 160vw" className="arch h-[420px] sm:h-[600px] lg:h-[640px]" />
        </header>
      </div>

      <section aria-labelledby="live" className="section-y relative bg-blush">
        <Waterline />
        <div className="wrap grid gap-12 lg:grid-cols-[340px_1fr] lg:gap-20">
          <h2 id="live" className="display-2">What it is like to live here</h2>
          <div className="flex flex-col">
            {place.live.map((item) => (
              <div key={item.title} className="grid gap-3 border-t-2 border-wine/20 py-8 sm:grid-cols-[200px_1fr] sm:gap-8">
                <h3 className="title-md">{item.title}</h3>
                <p className="text-body text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="districts" className="section-y">
        <div className="wrap">
          <h2 id="districts" className="display-2 max-w-[640px]">Where to look in {place.name}</h2>
          <ul data-reveal="children" className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {place.districts.map((district) => (
              <li key={district.name} className="flex flex-col gap-3 border-t-2 border-wine pt-5">
                <h3 className="title-md">{district.name}</h3>
                <p className="text-body text-muted">{district.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="day" className="section-y relative bg-wine text-white">
        <Waterline light />
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-8">
            <h2 id="day" className="display-2">{place.dayTitle}</h2>
            <div className="border-l-2 border-rose pl-6">
              <p className="text-tiny caps text-rose">The honest part</p>
              <p className="mt-3 max-w-[440px] text-lead">{place.honest}</p>
            </div>
          </div>
          <ol>
            {place.day.map((moment) => (
              <li key={moment.time} className="flex gap-8 border-t-2 border-white/20 py-7">
                <span className="w-24 shrink-0 font-display text-[36px] leading-none font-medium text-rose italic">{moment.time}</span>
                <p className="text-lead">{moment.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="homes" className="section-y">
        <div className="wrap">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <h2 id="homes" className="display-2">Homes in {place.name}</h2>
            <ButtonLink to={`/buy?location=${place.name}`} variant="outline">Filter these homes</ButtonLink>
          </div>
          <HomeGrid homes={homes.slice(0, homes.length > 3 ? 3 : homes.length)}>
            {homes.length < 3 && (
              <li className="flex flex-col justify-center gap-5 bg-blush p-8">
                <p className="title-lg">More are on the private list</p>
                <AdvisorStrip advisor={findAdvisor(place.advisor)!} label="Ask your advisor" />
              </li>
            )}
          </HomeGrid>
          <nav aria-label="Other areas" className="mt-16 flex flex-wrap items-baseline gap-x-10 gap-y-3 border-t-2 border-line pt-8">
            <span className="text-tiny caps text-muted">Also look at</span>
            {neighbourhoods.filter((other) => other !== place).map((other) => (
              <Link key={other.slug} to={`/neighbourhoods/${other.slug}`} className="title-lg text-wine decoration-1 underline-offset-4 hover:underline">
                {other.name}
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </>
  );
}
