import { useSearchParams } from "react-router-dom";
import { ContactForm, topics } from "../components/ContactForm";
import { Frame } from "../components/Img";
import { OfficeInfo } from "../components/OfficeInfo";
import { PageHead } from "../components/PageHead";
import { TextLink } from "../components/ui";
import { findAdvisor } from "../data/advisors";
import { developments } from "../data/developments";
import { useHydrated } from "../lib/hooks";

const directions = [
  { title: "By metro", text: "Baixa-Chiado station, exit toward Largo do Chiado. Then three minutes downhill." },
  { title: "By train from Cascais", text: "Get off at Cais do Sodré and walk up Rua do Alecrim. It is steep, short and lined with windows." },
  { title: "By car", text: "Please do not. If you must, use the car park at Praça Luís de Camões." },
];

export function ContactPage() {
  const [params] = useSearchParams();
  const hydrated = useHydrated();
  const read = (key: string) => (hydrated ? (params.get(key) ?? "") : "");
  const topic = topics.some((item) => item.value === read("topic")) ? read("topic") : "buying";
  const advisor = findAdvisor(read("advisor"));
  const project = developments.find((item) => item.id === read("about"));

  return (
    <>
      <PageHead title="Tell us what you are looking for" current="Contact" intro="A person reads every message. Write in any language you like, and we will find the colleague who speaks it." />
      <div className="wrap grid gap-14 pb-20 lg:grid-cols-[1fr_460px] lg:gap-24 lg:pb-[120px]">
        <section aria-label="Send a message" className="border-2 border-line p-6 sm:p-12">
          <ContactForm key={`${topic}${advisor?.slug}${project?.id}`} topic={topic} to={advisor?.name} message={project ? `Please send me the plans for ${project.name} in ${project.place}.` : ""} />
        </section>
        <section aria-labelledby="office" className="flex flex-col items-start gap-8">
          <h2 id="office" className="title-lg">The office on Rua das Flores</h2>
          <div className="w-full">
            <OfficeInfo />
          </div>
          <TextLink to="/book-a-viewing">Book a viewing instead</TextLink>
        </section>
      </div>
      <section aria-labelledby="finding" className="bg-blush">
        <div className="wrap">
          <div className="grid items-center gap-12 py-16 lg:grid-cols-[560px_1fr] lg:gap-24 lg:py-[120px]">
            <Frame name="alfama-street" alt="Steep Lisbon street with a lantern and the river below" parallax={0.94} sizes="(min-width: 1024px) 900px, 160vw" className="h-[300px] sm:h-[440px] lg:h-[520px]" />
            <div>
              <h2 id="finding" className="display-2">Finding us</h2>
              <dl className="mt-8">
                {directions.map((item) => (
                  <div key={item.title} className="border-t-2 border-wine/20 py-6">
                    <dt className="title-md">{item.title}</dt>
                    <dd className="mt-2 text-body text-muted">{item.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
