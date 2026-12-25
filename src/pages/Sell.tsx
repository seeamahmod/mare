import { Accordion } from "../components/Accordion";
import { Frame } from "../components/Img";
import { OfficeInfo } from "../components/OfficeInfo";
import { Crumbs } from "../components/PageHead";
import { FactRows } from "../components/ui";
import { ValuationForm } from "../components/ValuationForm";
import { sellFaqs, sellSteps } from "../data/sell";

export const SellPage = () => (
  <>
    <section className="bg-blush">
      <div className="wrap pt-6 lg:pt-8">
        <Crumbs trail={[]} current="Sell" />
        <div className="grid gap-12 pt-10 pb-16 lg:grid-cols-[1fr_1.3fr] lg:gap-16 lg:pt-14 lg:pb-[120px] desk:grid-cols-[1fr_644px] desk:gap-24">
          <div className="flex flex-col gap-8">
            <h1 className="display-1">Sell your home with a price you can defend</h1>
            <p className="text-lead text-muted">Ask for a valuation and get a number with its reasons: what sold on your street, what did not, and what we would change before the first photo.</p>
            <OfficeInfo />
          </div>
          <ValuationForm />
        </div>
      </div>
    </section>
    <section aria-labelledby="how" className="section-y">
      <div className="wrap grid gap-14 lg:grid-cols-[440px_1fr] lg:gap-24">
        <Frame name="stair-hall" alt="Double-height hall with a pale staircase in morning sun" sizes="(min-width: 1024px) 440px, 100vw" className="arch h-[460px] lg:sticky lg:top-28 lg:h-[600px]" />
        <div>
          <h2 id="how" className="display-2">How we sell a home</h2>
          <ol className="mt-8">
            {sellSteps.map((step) => (
              <li key={step.title} className="grid gap-3 border-t-2 border-line py-8 sm:grid-cols-[120px_1fr]">
                <span className="text-tiny caps leading-[2.2] text-wine">{step.when}</span>
                <div>
                  <h3 className="title-lg">{step.title}</h3>
                  <p className="mt-3 max-w-[540px] text-body text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
    <section aria-labelledby="papers" className="section-y bg-wine text-white">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-24">
        <div className="flex flex-col gap-6">
          <h2 id="papers" className="display-2">Six papers to find this weekend</h2>
          <p className="max-w-[460px] text-lead text-rose">Most delays come from a missing document, not a missing buyer. Start with these and you are already ahead.</p>
        </div>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {["Land registry certificate", "Property tax record", "Use licence", "Energy certificate", "Condominium statement", "Technical file, for homes licensed after March 2004"].map((paper) => (
            <li key={paper} className="border-t-2 border-white/20 py-5 font-medium">{paper}</li>
          ))}
        </ul>
      </div>
    </section>
    <section aria-labelledby="questions" className="section-y">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr] desk:grid-cols-[1fr_760px] lg:gap-20">
        <div className="flex flex-col gap-8">
          <h2 id="questions" className="display-2">Sellers ask us</h2>
          <FactRows rows={[["Average time to an offer", "18 days"], ["Homes sold since 1998", "€412m"]]} />
        </div>
        <Accordion items={sellFaqs} />
      </div>
    </section>
  </>
);
