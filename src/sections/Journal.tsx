import { ArticleCard } from "../components/ArticleCard";
import { Eyebrow, TextLink } from "../components/ui";
import { articles } from "../data/articles";

export function Journal() {
  const [lead, second] = articles;
  return (
    <section data-section="08" className="section-b bg-white">
      <div className="wrap">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-[694px] flex-col gap-5">
            <Eyebrow numeral="VI.">Journal</Eyebrow>
            <h2 className="display-1">Guides for buying property in Portugal</h2>
          </div>
          <TextLink to="/journal">All articles</TextLink>
        </div>
        <div data-reveal="children" className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[1fr_340px] lg:gap-6 desk:grid-cols-[1fr_384px]">
          <ArticleCard article={lead} large />
          <ArticleCard article={second} />
        </div>
      </div>
    </section>
  );
}
