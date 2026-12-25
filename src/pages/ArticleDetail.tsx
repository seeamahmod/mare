import { useParams } from "react-router-dom";
import { AdvisorStrip } from "../components/AdvisorStrip";
import { ArticleBody } from "../components/ArticleBody";
import { ArticleCard, ArticleMeta } from "../components/ArticleCard";
import { Frame } from "../components/Img";
import { Crumbs } from "../components/PageHead";
import { ButtonLink } from "../components/ui";
import { findAdvisor } from "../data/advisors";
import { articles, findArticle } from "../data/articles";
import { NotFound } from "./NotFound";

export function ArticleDetail() {
  const article = findArticle(useParams().slug);
  if (!article) return <NotFound />;
  // The three that follow in the journal, starting again at the top, so every article is linked from another one.
  const at = articles.indexOf(article);
  const next = [...articles, ...articles].slice(at + 1, at + 4);

  return (
    <>
      <article>
        <header className="wrap pt-6 lg:pt-8">
          <Crumbs trail={[{ label: "Journal", to: "/journal" }]} current={article.category} />
          <div className="mx-auto mt-10 flex max-w-[920px] flex-col items-center gap-6 text-center lg:mt-14">
            <ArticleMeta article={article} />
            <h1 className="display-1 text-balance">{article.title}</h1>
            <time dateTime={article.date} className="text-small text-muted">{article.dateLabel}</time>
          </div>
          <Frame name={article.photo.image} alt={article.photo.alt} position={article.photo.position} priority sizes="(min-width: 1366px) 1320px, 100vw" className="mt-10 h-[260px] sm:h-[440px] lg:mt-14 lg:h-[560px]" />
        </header>
        <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-12 py-14 lg:grid-cols-[280px_minmax(0,680px)] lg:gap-24 lg:py-20">
          <aside aria-label="About this article" className="order-2 flex flex-col items-start gap-8 lg:sticky lg:top-28 lg:order-1 lg:self-start">
            <AdvisorStrip advisor={findAdvisor(article.author)!} label="Written by" />
            <ButtonLink to={article.related.to} variant="outline" className="whitespace-normal! py-3">{article.related.label}</ButtonLink>
          </aside>
          <div className="order-1 lg:order-2">
            <ArticleBody blocks={article.body} />
          </div>
        </div>
      </article>
      <section aria-labelledby="next" className="section-y bg-blush">
        <div className="wrap">
          <h2 id="next" className="display-2 mb-12">Keep reading</h2>
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {next.map((other) => (
              <ArticleCard key={other.slug} article={other} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
