import { Link } from "react-router-dom";
import type { Advisor } from "../data/advisors";
import { GlobeIcon } from "./icons";
import { Frame } from "./Img";

export const AdvisorCard = ({ advisor, level: Heading = "h3" }: { advisor: Advisor; level?: "h2" | "h3" }) => (
  <article className="group relative flex flex-col gap-5">
    <Frame name={advisor.image} alt={advisor.alt} position={advisor.position} sizes="(min-width: 1024px) 424px, (min-width: 640px) 46vw, 82vw" parallax={0.94} className="arch h-[400px] sm:h-[480px]" />
    <div className="flex flex-col gap-1">
      <Heading className="title-md">
        <Link to={`/advisors/${advisor.slug}`} className="decoration-1 underline-offset-4 group-hover:underline after:absolute after:inset-0">
          {advisor.name}
        </Link>
      </Heading>
      <p className="text-small font-medium text-muted">{advisor.role}</p>
    </div>
    <p className="flex items-center gap-2 text-small">
      <GlobeIcon size={16} className="text-wine" />
      {advisor.languages}
    </p>
  </article>
);
