import { Crumbs } from "../components/PageHead";
import type { LegalPageData } from "../data/legal";

export const LegalPage = ({ page }: { page: LegalPageData }) => (
  <article className="wrap section-b pt-6 lg:pt-8">
    <Crumbs trail={[]} current={page.title} />
    <header className="mt-8 grid gap-6 border-b-2 border-wine pb-12 lg:mt-12 lg:grid-cols-[1fr_560px] lg:items-end">
      <h1 className="display-1">{page.title}</h1>
      <p className="text-lead text-muted">{page.intro}</p>
    </header>
    {page.sections.map((section) => (
      <section key={section.heading} className="grid gap-4 border-b-2 border-line py-10 lg:grid-cols-[1fr_1.6fr] desk:grid-cols-[1fr_760px]">
        <h2 className="title-md">{section.heading}</h2>
        {section.paragraphs.map((text) => (
          <p key={text} className="text-body text-muted lg:col-start-2">{text}</p>
        ))}
      </section>
    ))}
    <p className="pt-8 text-small text-muted">Last updated 25 December 2026</p>
  </article>
);
