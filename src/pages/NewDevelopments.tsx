import { AdvisorStrip } from "../components/AdvisorStrip";
import { Frame } from "../components/Img";
import { PageHead } from "../components/PageHead";
import { ButtonLink, TextLink } from "../components/ui";
import { findAdvisor } from "../data/advisors";
import { developments, offPlanSteps } from "../data/developments";

export const NewDevelopmentsPage = () => (
  <>
    <PageHead title="New developments we would live in" current="New developments" intro="We turn down most projects we are offered. These three passed our architect, our lawyer and a visit in the rain." />
    <div className="wrap flex flex-col gap-20 pb-20 lg:gap-28 lg:pb-[120px]">
      {developments.map((project, index) => (
        <article key={project.id} id={project.id} className="grid scroll-mt-28 gap-8 lg:grid-cols-12 lg:gap-6">
          <Frame name={project.photo.image} alt={project.photo.alt} eager={index === 0} parallax={0.94} sizes="(min-width: 1366px) 880px, 100vw" className={`h-[280px] sm:h-[460px] lg:h-[540px] ${index % 2 ? "lg:order-2 lg:col-span-7" : "lg:col-span-7"}`} />
          <div className={`flex flex-col gap-6 lg:col-span-5 lg:justify-center ${index % 2 ? "lg:pr-12" : "lg:pl-12"}`}>
            <p className="flex flex-wrap gap-x-4 gap-y-1 text-tiny caps text-wine">
              <span>{project.status}</span>
              <span className="text-muted">Handover {project.handover}</span>
            </p>
            <div>
              <h2 className="display-2">{project.name}</h2>
              <p className="mt-3 font-medium text-muted">{project.place}, from {project.from}</p>
            </div>
            <p className="text-body text-muted">{project.text}</p>
            <table className="w-full text-left text-small">
              <caption className="sr-only">Homes available at {project.name}</caption>
              <thead>
                <tr className="text-tiny text-muted">
                  {["Home", "Size", "From", "Left"].map((head) => (
                    <th key={head} scope="col" className="pb-2 caps">{head}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {project.units.map((unit) => (
                  <tr key={unit.type} className="border-t-2 border-line">
                    <th scope="row" className="py-3 pr-2 font-semibold">{unit.type}</th>
                    <td className="py-3 pr-2 whitespace-nowrap">{unit.size}</td>
                    <td className="py-3 pr-2 whitespace-nowrap">{unit.price}</td>
                    <td className="py-3 whitespace-nowrap">{unit.left}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <ButtonLink to={`/contact?topic=developments&about=${project.id}&advisor=${project.advisor}`}>Ask for the plans</ButtonLink>
              <TextLink to={`/neighbourhoods/${project.placeSlug}`}>About the area</TextLink>
            </div>
          </div>
        </article>
      ))}
    </div>
    <section aria-labelledby="offplan" className="section-y bg-blush">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_480px] lg:gap-20">
        <div>
          <h2 id="offplan" className="display-2">Buying before it is built</h2>
          <ol className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {offPlanSteps.map((step, index) => (
              <li key={step.title}>
                <span aria-hidden="true" className="font-display text-[44px] leading-none font-medium text-wine italic">0{index + 1}</span>
                <h3 className="title-md mt-4">{step.title}</h3>
                <p className="mt-2 text-body text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14 border-t-2 border-wine/20 pt-8">
            <AdvisorStrip advisor={findAdvisor("filipa-xavier")!} label="Your advisor for new homes" />
          </div>
        </div>
        <Frame name="architect-models" alt="Architect leaning over white models of small houses in a studio" sizes="(min-width: 1024px) 480px, 100vw" position="50% 12%" className="arch h-[420px] lg:h-[620px]" />
      </div>
    </section>
  </>
);
