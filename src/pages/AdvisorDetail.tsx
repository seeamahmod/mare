import { useParams } from "react-router-dom";
import { DevelopmentGrid } from "../components/DevelopmentGrid";
import { HomeGrid } from "../components/HomeGrid";
import { Frame } from "../components/Img";
import { Crumbs } from "../components/PageHead";
import { ButtonLink, FactRows, TextLink } from "../components/ui";
import { findAdvisor } from "../data/advisors";
import { articles } from "../data/articles";
import { developments } from "../data/developments";
import { homes } from "../data/homes";
import { NotFound } from "./NotFound";

export function AdvisorDetail() {
  const advisor = findAdvisor(useParams().slug);
  if (!advisor) return <NotFound />;
  const first = advisor.name.split(" ")[0];
  const own = homes.filter((home) => home.advisor === advisor.slug);
  const projects = developments.filter((project) => project.advisor === advisor.slug);
  const written = articles.filter((article) => article.author === advisor.slug);

  return (
    <>
      <div className="wrap pt-6 lg:pt-8">
        <Crumbs trail={[{ label: "Advisors", to: "/advisors" }]} current={advisor.name} />
        <header className="mt-8 grid gap-10 pb-16 lg:mt-10 lg:grid-cols-[420px_1fr] lg:gap-20 lg:pb-[120px] desk:grid-cols-[500px_1fr] desk:gap-24">
          <Frame name={advisor.image} alt={advisor.alt} position="50% 8%" priority sizes="(min-width: 1024px) 500px, 100vw" className="arch h-[460px] sm:h-[620px]" />
          <div className="flex flex-col items-start gap-8 lg:pt-10">
            <div>
              <h1 className="display-1">{advisor.name}</h1>
              <p className="mt-4 text-lead font-medium text-wine">{advisor.role}</p>
            </div>
            {advisor.bio.map((text) => (
              <p key={text} className="max-w-[600px] text-lead text-muted">{text}</p>
            ))}
            <FactRows className="w-full max-w-[600px]" rows={[["Looks after", advisor.region], ["Speaks", advisor.languages], projects.length ? ["Projects on show", String(projects.length)] : ["Homes on show", String(own.length)]]} />
            <ButtonLink to={`/contact?topic=buying&advisor=${advisor.slug}`}>Write to {first}</ButtonLink>
          </div>
        </header>
      </div>
      <section aria-labelledby="ask" className="section-y bg-wine text-white">
        <div className="wrap grid gap-12 lg:grid-cols-3 lg:gap-16">
          <div>
            <h2 id="ask" className="display-2">Ask {first} about</h2>
            <ul className="mt-6 flex flex-col gap-2 text-rose">
              {advisor.helps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          {advisor.asks.map((item) => (
            <div key={item.question} className="border-t-2 border-white/20 pt-6">
              <h3 className="font-semibold text-rose">{item.question}</h3>
              <p className="mt-4 font-display text-[28px] leading-[1.25] font-medium italic">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>
      <section aria-labelledby="own" className="section-y">
        <div className="wrap">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <h2 id="own" className="display-2">{projects.length ? "Projects" : "Homes"} {first} can show you</h2>
            <TextLink to={advisor.regionPath}>{projects.length ? "All new developments" : "About the area"}</TextLink>
          </div>
          {projects.length ? <DevelopmentGrid projects={projects} /> : <HomeGrid homes={own.slice(0, 3)} />}
          {written.length > 0 && (
            <div className="mt-20 border-t-2 border-line pt-8">
              <h2 className="title-lg">Written by {first}</h2>
              <ul className="mt-4 flex flex-col gap-2">
                {written.map((article) => (
                  <li key={article.slug}>
                    <TextLink to={`/journal/${article.slug}`}>{article.title}</TextLink>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
