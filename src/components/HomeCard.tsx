import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { formatPrice, type Home } from "../data/homes";
import { AreaIcon, BathtubIcon, BedIcon, PinIcon } from "./icons";
import { Frame } from "./Img";

const Meta = ({ icon, children }: { icon: ReactNode; children: ReactNode }) => (
  <li className="flex items-center gap-2">
    {icon}
    {children}
  </li>
);

export const HomeMeta = ({ home, className = "" }: { home: Home; className?: string }) => (
  <ul className={`flex flex-wrap gap-x-6 gap-y-2 text-small font-medium ${className}`}>
    <Meta icon={<BedIcon />}>{home.beds} beds</Meta>
    <Meta icon={<BathtubIcon />}>
      {home.baths} {home.baths === 1 ? "bath" : "baths"}
    </Meta>
    <Meta icon={<AreaIcon />}>{home.size} m²</Meta>
  </ul>
);

export function HomeCard({ home, level: Heading = "h3" }: { home: Home; level?: "h2" | "h3" }) {
  const [photo] = home.photos;
  return (
    <article className="group relative flex flex-col gap-5">
      <Frame name={photo.image} alt={photo.alt} position={photo.position} sizes="(min-width: 1024px) 424px, (min-width: 640px) 50vw, 90vw" parallax={0.95} className="h-[260px] sm:h-[300px]" />
      {home.tag && <p className="absolute top-4 left-4 bg-white px-3 py-1.5 text-tiny caps text-wine">{home.tag}</p>}
      <p className="font-display text-[36px] leading-none font-semibold text-wine">{formatPrice(home.price)}</p>
      <div className="flex flex-col gap-1.5">
        <Heading className="text-[18px] leading-[1.5] font-semibold">
          <Link to={`/buy/${home.slug}`} className="underline-offset-4 group-hover:underline after:absolute after:inset-0">
            {home.title}
          </Link>
        </Heading>
        <p className="flex items-center gap-1.5 text-small text-muted">
          <PinIcon size={16} />
          {home.area}, {home.location}
        </p>
      </div>
      <HomeMeta home={home} className="border-t-2 border-line pt-4" />
    </article>
  );
}
