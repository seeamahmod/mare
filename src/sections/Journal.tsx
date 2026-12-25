import { ArticleCard } from "../components/ArticleCard";
import { RailArrows, RailList, useRail } from "../components/Rail";
import { Eyebrow, TextLink } from "../components/ui";
import { articles } from "../data/articles";

/** Pairs of one wide and one narrow card, so every view repeats the first one. */
const widths = ["lg:w-[calc(100%-364px)] desk:w-[calc(100%-408px)]", "lg:w-[340px] desk:w-[384px]"];

export function Journal() {
  const rail = useRail();
  return (
    <section data-section="08" className="section-b bg-white">
      <div className="wrap">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-[694px] flex-col gap-5">
            <Eyebrow numeral="VI.">Journal</Eyebrow>
            <h2 className="display-1">Guides for buying property in Portugal</h2>
          </div>
          <div className="flex w-full items-center justify-between gap-8 lg:w-auto lg:items-end">
            <RailArrows rail={rail} label="articles" className="max-lg:order-last" />
            <TextLink to="/journal">All articles</TextLink>
          </div>
        </div>
        <div className="mt-10 lg:mt-14">
          <RailList rail={rail} reveal>
            {articles.map((article, index) => (
              <li key={article.slug} className={`w-[86%] shrink-0 snap-start sm:w-[60%] ${widths[index % 2]}`}>
                <ArticleCard article={article} large={index % 2 === 0} rail />
              </li>
            ))}
          </RailList>
        </div>
      </div>
    </section>
  );
}
