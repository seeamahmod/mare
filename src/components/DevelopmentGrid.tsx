import { Link } from "react-router-dom";
import type { Development } from "../data/developments";
import { Frame } from "./Img";

export const DevelopmentGrid = ({ projects }: { projects: Development[] }) => (
  <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
    {projects.map((project) => (
      <li key={project.id} className="group relative flex flex-col gap-5">
        <Frame name={project.photo.image} alt={project.photo.alt} position={project.photo.position} sizes="(min-width: 1024px) 424px, (min-width: 640px) 50vw, 90vw" parallax={0.95} className="h-[260px] sm:h-[300px]" />
        <div className="flex flex-col gap-1.5">
          <h3 className="title-md">
            <Link to={`/new-developments#${project.id}`} className="decoration-1 underline-offset-4 group-hover:underline after:absolute after:inset-0">
              {project.name}
            </Link>
          </h3>
          <p className="text-small text-muted">{project.place}, from {project.from}</p>
        </div>
        <p className="border-t-2 border-line pt-4 text-small font-medium">
          {project.status}, handover {project.handover.toLowerCase()}
        </p>
      </li>
    ))}
  </ul>
);
