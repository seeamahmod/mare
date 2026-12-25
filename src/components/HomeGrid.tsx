import type { ReactNode } from "react";
import type { Home } from "../data/homes";
import { HomeCard } from "./HomeCard";

export const HomeGrid = ({ homes, level, children }: { homes: Home[]; level?: "h2" | "h3"; children?: ReactNode }) => (
  <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
    {homes.map((home) => (
      <li key={home.slug}>
        <HomeCard home={home} level={level} />
      </li>
    ))}
    {children}
  </ul>
);
