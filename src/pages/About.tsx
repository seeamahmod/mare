import { AdvisorCard } from "../components/AdvisorCard";
import { Frame } from "../components/Img";
import { Crumbs } from "../components/PageHead";
import { ButtonLink, Waterline } from "../components/ui";
import { promises, timeline } from "../data/about";
import { advisors } from "../data/advisors";

export const AboutPage = () => (
  <>
    <header className="wrap pt-6 lg:pt-8">
      <Crumbs trail={[]} current="About us" />
      <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-6">
        <h1 className="display-hero lg:col-span-8 lg:self-end lg:pb-12">A family agency named after the tide</h1>
        <Frame name="cascais-pool-sunset" alt="Pool terrace and olive tree above the sea at sunset" priority sizes="(min-width: 1024px) 430px, 100vw" position="50% 70%" className="arch h-[380px] lg:col-span-4 lg:h-[560px]" />
      </div>
      <div className="grid gap-6 border-t-2 border-wine pt-8 pb-16 max-lg:mt-10 lg:grid-cols-2 lg:gap-24 lg:pb-[120px]">
        <p className="title-lg text-wine">Maré is the Portuguese word for tide. It comes in, it goes out, and people who live beside it learn to wait for the right moment.</p>
        <p className="text-lead text-muted">That is roughly how we sell homes. We have worked in Lisbon and along the coast since 1998, and the families who bought from us in the first year now send their children. We know the staircases, the wind and which notary has parking.</p>
      </div>
    </header>
    <section aria-labelledby="story" className="section-y relative bg-blush">
      <Waterline />
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr] desk:grid-cols-[1fr_760px] lg:gap-20">
        <h2 id="story" className="display-2 lg:sticky lg:top-28 lg:self-start">Twenty-seven years, briefly</h2>
        <ol>
          {timeline.map((item) => (
            <li key={item.year} className="grid gap-3 border-t-2 border-wine/20 py-8 sm:grid-cols-[160px_1fr] sm:gap-8">
              <span className="font-display text-[44px] leading-none font-medium text-wine italic">{item.year}</span>
              <p className="text-lead text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
    <section aria-labelledby="promises" className="section-y">
      <div className="wrap">
        <h2 id="promises" className="display-1 max-w-[760px]">Three habits we are known for</h2>
        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[1fr_1fr_1fr] lg:gap-16">
          {promises.map((promise) => (
            <div key={promise.title} className="border-t-2 border-wine pt-6">
              <h3 className="title-lg">{promise.title}</h3>
              <p className="mt-4 text-body text-muted">{promise.text}</p>
            </div>
          ))}
        </div>
        <Frame name="alfama-street" alt="Tiled façades and hanging laundry on a steep street in Alfama" parallax={0.92} sizes="(min-width: 1366px) 1320px, 130vw" className="mt-16 h-[280px] sm:h-[460px] lg:mt-24 lg:h-[560px]" />
      </div>
    </section>
    <section aria-labelledby="team" className="section-b">
      <div className="wrap">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <h2 id="team" className="display-2">The people you will talk to</h2>
          <ButtonLink to="/careers" variant="outline">Work with us</ButtonLink>
        </div>
        <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {advisors.map((advisor) => (
            <li key={advisor.slug}>
              <AdvisorCard advisor={advisor} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  </>
);
