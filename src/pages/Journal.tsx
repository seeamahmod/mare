import { useState } from "react";
import { Link } from "react-router-dom";
import { ArticleCard, ArticleMeta } from "../components/ArticleCard";
import { Img } from "../components/Img";
import { PageHead } from "../components/PageHead";
import { articles } from "../data/articles";

const categories = ["All", ...new Set(articles.map((article) => article.category))];

export function JournalPage() {
  const [category, setCategory] = useState("All");
  const [lead, ...rest] = articles.filter((article) => category === "All" || article.category === category);

  return (
    <>
      <PageHead title="Notes for people buying property in Portugal" current="Journal" intro="Written by our advisors between viewings. Short where possible, long where money is involved.">
        <div role="group" aria-label="Filter by subject" className="rail -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
          {categories.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
              className="min-h-11 shrink-0 border-2 border-line px-5 font-medium transition-colors hover:border-wine aria-pressed:border-wine aria-pressed:bg-wine aria-pressed:text-white"
            >
              {name}
            </button>
          ))}
        </div>
      </PageHead>
      <div className="wrap section-b" aria-live="polite">
        <ArticleCard article={lead} large level="h2" sizes="(min-width: 1366px) 1320px, 100vw" />
        {rest.length > 0 && (
          <ul className="mt-16 lg:mt-24">
            {rest.map((article) => (
              <li key={article.slug} className="group relative grid gap-5 border-t-2 border-line py-8 sm:grid-cols-[220px_1fr] sm:items-center sm:gap-10 lg:grid-cols-[300px_1fr_auto] lg:gap-14">
                <Img name={article.photo.image} alt={article.photo.alt} position={article.photo.position} sizes="(min-width: 640px) 320px, 100vw" className="h-[220px] w-full sm:h-[160px] lg:h-[200px]" />
                <div className="flex flex-col gap-4">
                  <ArticleMeta article={article} />
                  <h2 className="title-lg max-w-[640px]">
                    <Link to={`/journal/${article.slug}`} className="decoration-1 underline-offset-4 group-hover:underline after:absolute after:inset-0">{article.title}</Link>
                  </h2>
                  <p className="max-w-[600px] text-body text-muted">{article.excerpt}</p>
                </div>
                <time dateTime={article.date} className="text-small text-muted max-lg:hidden">{article.dateLabel}</time>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
