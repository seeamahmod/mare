import { useParams } from "react-router-dom";
import { AdvisorStrip } from "../components/AdvisorStrip";
import { Gallery } from "../components/Gallery";
import { HomeGrid } from "../components/HomeGrid";
import { HomeMeta } from "../components/HomeCard";
import { CheckIcon, PinIcon } from "../components/icons";
import { Crumbs } from "../components/PageHead";
import { FactRows, TextLink } from "../components/ui";
import { ViewingRequest } from "../components/ViewingRequest";
import { findAdvisor } from "../data/advisors";
import { findHome, formatPrice, homes, type Home } from "../data/homes";
import { neighbourhoods } from "../data/neighbourhoods";
import { purchaseCosts } from "../lib/purchase-costs";
import { NotFound } from "./NotFound";

const similarTo = (home: Home) => {
  const rank = (other: Home) => (other.location === home.location ? 0 : 1e9) + Math.abs(other.price - home.price);
  return homes.filter((other) => other !== home).sort((a, b) => rank(a) - rank(b)).slice(0, 3);
};

export function HomeDetail() {
  const home = findHome(useParams().slug);
  if (!home) return <NotFound />;
  const advisor = findAdvisor(home.advisor)!;
  const place = neighbourhoods.find((item) => item.name === home.location)!;
  const costs = purchaseCosts({ price: home.price, mortgage: 0, resident: false, mainHome: false });

  return (
    <>
      <div className="wrap pt-6 lg:pt-8">
        <Crumbs trail={[{ label: "Buy", to: "/buy" }]} current={home.title} />
        <header className="mt-6 mb-8 flex flex-col justify-between gap-6 lg:mt-8 lg:mb-10 lg:flex-row lg:items-end">
          <div className="flex max-w-[800px] flex-col gap-4">
            <p className="flex items-center gap-1.5 text-muted">
              <PinIcon size={16} />
              {home.area}, {home.location}
            </p>
            <h1 className="display-2">{home.title}</h1>
          </div>
          <div className="flex flex-col gap-3 lg:items-end">
            <p className="font-display text-[44px] leading-none font-semibold text-wine">{formatPrice(home.price)}</p>
            <HomeMeta home={home} />
          </div>
        </header>
        <Gallery key={home.slug} photos={home.photos} title={home.title} />
      </div>

      <div className="wrap">
        <div className="section-y grid gap-14 lg:grid-cols-[1fr_400px] lg:gap-16 desk:gap-24">
          <div className="flex flex-col gap-14 lg:gap-20">
            <section aria-labelledby="about-home" className="flex flex-col gap-6">
              <h2 id="about-home" className="title-lg max-w-[640px] text-wine">
                {home.summary}
              </h2>
              {home.story.map((text) => (
                <p key={text} className="max-w-[640px] text-lead text-muted">
                  {text}
                </p>
              ))}
            </section>
            <section aria-labelledby="features">
              <h2 id="features" className="title-lg">
                What you get
              </h2>
              <ul className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                {home.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 font-medium">
                    <CheckIcon className="mt-[3px] text-wine" />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="facts">
              <h2 id="facts" className="title-lg mb-6">
                The facts
              </h2>
              <FactRows rows={[["Type", home.type], ...home.facts.map(({ label, value }): [string, string] => [label, value])]} />
            </section>
            <section aria-labelledby="street" className="flex flex-col items-start gap-5 bg-blush p-6 sm:p-10">
              <h2 id="street" className="title-lg">
                Living in {home.area}
              </h2>
              <p className="max-w-[600px] text-body text-muted">{home.street}</p>
              <TextLink to={`/neighbourhoods/${place.slug}`}>Read about {place.name}</TextLink>
            </section>
          </div>
          <aside aria-label="Viewing and advisor" className="flex flex-col gap-10 lg:sticky lg:top-28 lg:self-start">
            <div className="border-2 border-line p-6 sm:p-8">
              <ViewingRequest key={home.slug} home={home} advisor={advisor} />
            </div>
            <AdvisorStrip advisor={advisor} label="Your advisor for this home" />
            <div className="flex flex-col gap-3 border-t-2 border-line pt-6">
              <h2 className="font-semibold">Taxes on top of the price</h2>
              <p className="text-small text-muted">
                About {formatPrice(costs.taxes)} for a buyer who is not tax resident: 7.5% IMT and 0.8% stamp duty. An estimate, without notary, registration or lawyer.
              </p>
              <TextLink to="/buying-guide#estimator">Work out your own case</TextLink>
            </div>
          </aside>
        </div>
      </div>

      <section aria-labelledby="similar" className="section-b">
        <div className="wrap">
          <h2 id="similar" className="display-2 mb-10">
            You may also like
          </h2>
          <HomeGrid homes={similarTo(home)} />
        </div>
      </section>
    </>
  );
}
