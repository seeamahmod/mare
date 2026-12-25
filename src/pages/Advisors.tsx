import { Link } from "react-router-dom";
import { Frame } from "../components/Img";
import { GlobeIcon } from "../components/icons";
import { PageHead } from "../components/PageHead";
import { ButtonLink, TextLink } from "../components/ui";
import { advisors } from "../data/advisors";

export const AdvisorsPage = () => (
  <>
    <PageHead title="One advisor, from first call to keys" current="Advisors" intro="You will not be passed around. The person who answers your first message is the person at the notary with you." />
    <div className="wrap flex flex-col gap-20 pb-20 lg:gap-24 lg:pb-[120px]">
      {advisors.map((advisor, index) => (
        <article key={advisor.slug} className={`flex flex-col gap-8 lg:items-center lg:gap-24 ${index % 2 ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
          <Frame name={advisor.image} alt={advisor.alt} position={advisor.position} eager={index === 0} parallax={0.94} sizes="(min-width: 1024px) 480px, 100vw" className="arch h-[460px] shrink-0 sm:h-[560px] lg:w-[420px] desk:w-[480px]" />
          <div className="flex max-w-[620px] flex-col items-start gap-6">
            <p className="font-display text-[clamp(1.75rem,1.3rem+1.8vw,2.5rem)] leading-[1.2] font-medium italic">“{advisor.quote}”</p>
            <div className="flex flex-col gap-1">
              <h2 className="title-lg">
                <Link to={`/advisors/${advisor.slug}`} className="decoration-1 underline-offset-4 hover:underline">{advisor.name}</Link>
              </h2>
              <p className="font-medium text-muted">{advisor.role}</p>
            </div>
            <p className="flex items-center gap-2">
              <GlobeIcon className="text-wine" />
              {advisor.languages}
            </p>
            <TextLink to={`/advisors/${advisor.slug}`}>Read more about {advisor.name.split(" ")[0]}</TextLink>
          </div>
        </article>
      ))}
    </div>
    <section aria-labelledby="behind" className="section-y bg-blush">
      <div className="wrap grid gap-10 lg:grid-cols-3 lg:gap-16">
        <h2 id="behind" className="display-2">And two people behind them</h2>
        <div className="border-t-2 border-wine pt-6">
          <h3 className="title-md">The in-house lawyer</h3>
          <p className="mt-3 text-body text-muted">Reads the registry, the licences and the contract before you do, and translates the important parts into plain words.</p>
        </div>
        <div className="border-t-2 border-wine pt-6">
          <h3 className="title-md">The in-house architect</h3>
          <p className="mt-3 text-body text-muted">Checks roofs, damp and extensions, and tells you what the wall you want to remove is holding up.</p>
        </div>
        <div className="lg:col-start-2">
          <ButtonLink to="/book-a-viewing">Book a viewing</ButtonLink>
        </div>
      </div>
    </section>
  </>
);
