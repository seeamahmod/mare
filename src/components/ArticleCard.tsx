import { Link } from "react-router-dom";
import type { Article } from "../data/articles";
import { ClockIcon } from "./icons";
import { Frame } from "./Img";

export const ArticleMeta = ({ article }: { article: Article }) => (
  <p className="flex items-center gap-4">
    <span className="text-tiny caps text-wine">{article.category}</span>
    <span className="flex items-center gap-1.5 text-small text-muted">
      <ClockIcon size={16} />
      {article.minutes} min read
    </span>
  </p>
);

/** In a rail every photo keeps one height, so the headings line up. */
type Props = { article: Article; large?: boolean; rail?: boolean; level?: "h2" | "h3"; sizes?: string };

export const ArticleCard = ({ article, large, rail, level: Heading = "h3", sizes }: Props) => (
  <article className="group relative flex flex-col gap-5">
    <Frame
      name={article.photo.image}
      alt={article.photo.alt}
      position={article.photo.position}
      sizes={sizes ?? (large ? "(min-width: 1366px) 920px, (min-width: 1024px) 65vw, 100vw" : "(min-width: 1024px) 700px, 160vw")}
      parallax={0.95}
      className={large || rail ? "h-[280px] sm:h-[440px]" : "h-[280px] lg:h-[440px]"}
    />
    <ArticleMeta article={article} />
    <Heading className={large ? "title-lg max-w-[792px]" : "title-md"}>
      <Link to={`/journal/${article.slug}`} className="decoration-1 underline-offset-4 group-hover:underline after:absolute after:inset-0">
        {article.title}
      </Link>
    </Heading>
    <p className="text-body text-muted">{article.excerpt}</p>
  </article>
);
