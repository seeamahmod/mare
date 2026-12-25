import { Link } from "react-router-dom";

export const Logo = ({ light, onClick }: { light?: boolean; onClick?: () => void }) => (
  <Link to="/" onClick={onClick} aria-label="Maré, home page" className={`flex items-end gap-2.5 ${light ? "text-white" : "text-wine"}`}>
    <span className="font-display text-[36px] leading-none font-semibold">Maré</span>
    <span className={`text-tiny leading-[1.6] font-semibold tracking-[0.12em] whitespace-nowrap uppercase ${light ? "text-rose" : "text-muted"}`}>Homes · Lisboa</span>
  </Link>
);
