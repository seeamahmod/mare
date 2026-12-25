import { Frame } from "../components/Img";
import { Eyebrow, Waterline } from "../components/ui";

const steps = [
  { title: "Get a NIF and a Portuguese bank account", text: "Your tax number takes about a week. We introduce you to a lawyer who can apply on your behalf.", when: "Week 1", width: "max-w-[496px]" },
  { title: "Shortlist and view, in person or by video", text: "We send a private shortlist and walk every home live on video if you cannot fly in yet.", when: "Weeks 2 to 4", width: "max-w-[449px]" },
  { title: "Sign the CPCV and pay the deposit", text: "The promissory contract fixes the price and date. A deposit of 10% is standard in Portugal.", when: "Week 5", width: "max-w-[492px]" },
  { title: "Sign the escritura and get your keys", text: "The deed is signed at a notary, IMT tax is paid and the home is officially yours.", when: "Weeks 8 to 10", width: "max-w-[439px]" },
];

export function BuyingProcess() {
  return (
    <section data-section="04" className="section-y relative bg-wine text-white">
      <Waterline light />
      <div className="wrap">
        <div className="flex flex-col gap-14 lg:flex-row lg:items-start lg:gap-16 desk:gap-24">
          <div className="flex shrink-0 flex-col gap-7 lg:sticky lg:top-24 lg:w-[380px] desk:w-[440px]">
            <Eyebrow numeral="IV." light>
              Buying from abroad
            </Eyebrow>
            <h2 className="display-2">How to buy a home in Portugal as a foreigner</h2>
            <p className="text-lead text-rose">
              Most of our buyers live in the Netherlands, the UK, Brazil and the US. We handle the paperwork in your language, from first viewing to the notary.
            </p>
            <Frame name="key-and-contract" alt="Key and signed contract beside a coffee and a custard tart" sizes="(min-width: 1024px) 500px, 100vw" parallax={0.94} className="h-[240px] sm:h-[280px]" />
          </div>
          <div className="relative flex-1" data-tide-list="">
            <div data-tide-gauge="" aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-3 w-1.5 text-rose opacity-0 transition-opacity duration-300 sm:-left-5 sm:w-3 lg:-left-9 lg:w-5">
              <span data-tide-level="" className="absolute inset-y-0 left-0 w-px origin-top bg-current" />
              <span data-tide-mark="" className="absolute inset-x-0 top-0 h-0.5 bg-current" />
            </div>
            <ol>
              {steps.map((step, index) => (
                <li key={step.title} data-tide-step="" className="flex flex-wrap gap-x-6 gap-y-4 border-t-2 border-white/20 py-8 transition-opacity duration-500 sm:flex-nowrap sm:gap-x-10 sm:py-9">
                  <span aria-hidden="true" className="font-display text-[56px] leading-none font-medium text-rose italic">
                    0{index + 1}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-2.5">
                    <h3 className="title-md">{step.title}</h3>
                    <p className={`${step.width} text-body text-rose`}>{step.text}</p>
                    <p className="text-tiny caps text-rose sm:hidden">{step.when}</p>
                  </div>
                  <p className="hidden text-tiny caps whitespace-nowrap text-rose sm:block">{step.when}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
