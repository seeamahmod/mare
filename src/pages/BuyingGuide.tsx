import { Accordion } from "../components/Accordion";
import { CostEstimator, estimatorAssumptions } from "../components/CostEstimator";
import { CheckIcon } from "../components/icons";
import { PageHead } from "../components/PageHead";
import { ButtonLink, Waterline } from "../components/ui";
import { chapters, guideFaqs, taxSources } from "../data/guide";

export const BuyingGuidePage = () => (
  <>
    <PageHead title="How to buy a home in Portugal, in four words" current="Buying guide" intro="NIF, CPCV, IMT, escritura. Learn these four and you can follow every conversation between now and your keys." />
    <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-10 pb-20 lg:grid-cols-[280px_1fr] lg:gap-24 lg:pb-[120px]">
      <nav aria-label="In this guide" className="lg:sticky lg:top-28 lg:self-start">
        <ul className="rail -mx-5 flex gap-6 overflow-x-auto border-y-2 border-line px-5 md:mx-0 md:px-0 lg:flex-col lg:gap-0 lg:border-b-0">
          {[...chapters.map(({ id, term }) => ({ id, term })), { id: "estimator", term: "Cost estimator" }, { id: "faq", term: "Questions" }].map((item) => (
            <li key={item.id} className="shrink-0 lg:border-b-2 lg:border-line">
              <a href={`#${item.id}`} className="block py-3.5 font-semibold whitespace-nowrap hover:text-wine hover:underline">{item.term}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex flex-col gap-16 lg:gap-24">
        {chapters.map((chapter) => (
          <section key={chapter.id} id={chapter.id} aria-labelledby={`${chapter.id}-title`} className="grid scroll-mt-28 gap-8 border-t-2 border-wine pt-8 desk:grid-cols-[1fr_280px] desk:gap-16">
            <div>
              <p className="text-tiny caps text-wine">{chapter.when}</p>
              <h2 id={`${chapter.id}-title`} className="mt-4">
                <span className="display-1 block text-wine">{chapter.term}</span>
                <span className="title-md mt-3 block">{chapter.meaning}</span>
              </h2>
              {chapter.paragraphs.map((text) => (
                <p key={text} className="mt-5 max-w-[620px] text-lead text-muted">{text}</p>
              ))}
            </div>
            <div className="self-start bg-blush p-6">
              <h3 className="text-tiny caps text-muted">Have ready</h3>
              <ul className="mt-4 flex flex-col gap-3 text-small">
                {chapter.checklist.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <CheckIcon size={16} className="mt-0.5 text-wine" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </div>

    <section id="estimator" aria-labelledby="estimator-title" className="section-y relative scroll-mt-10 bg-blush">
      <Waterline />
      <div className="wrap">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 id="estimator-title" className="display-1 max-w-[720px] text-balance">What the purchase will really cost</h2>
          <p className="max-w-[380px] text-body text-muted">An estimate of the taxes for one home. It is not tax advice, and your lawyer should confirm the final figures.</p>
        </div>
        <CostEstimator />
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h3 className="title-md">What we assume</h3>
            <ul className="mt-5 flex list-disc flex-col gap-3 pl-5 text-body text-muted marker:text-wine">
              {estimatorAssumptions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="title-md">Where the rules come from</h3>
            <ul className="mt-5 flex flex-col">
              {taxSources.map((source) => (
                <li key={source.href} className="border-t-2 border-wine/20">
                  <a href={source.href} target="_blank" rel="noopener noreferrer" className="block py-3.5 font-semibold text-wine underline underline-offset-4">
                    {source.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-small text-muted">Checked in December 2026. Rules change, so check the date before you rely on a number.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="faq" aria-labelledby="faq-title" className="section-y scroll-mt-10">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr] desk:grid-cols-[1fr_760px] lg:gap-20">
        <div className="flex flex-col items-start gap-8">
          <h2 id="faq-title" className="display-2">Questions from the first phone call</h2>
          <ButtonLink to="/contact?topic=buying" variant="outline">Ask your own</ButtonLink>
        </div>
        <Accordion items={guideFaqs} />
      </div>
    </section>
  </>
);
