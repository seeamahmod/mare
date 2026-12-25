import type { Advisor } from "../data/advisors";
import { Img } from "./Img";
import { TextLink } from "./ui";

/** Small portrait with a name, a role and a way to read more. */
export const AdvisorStrip = ({ advisor, label }: { advisor: Advisor; label?: string }) => (
  <div className="flex items-center gap-5">
    <Img name={advisor.image} alt="" position="50% 10%" sizes="120px" className="arch h-24 w-20 shrink-0" />
    <div className="flex flex-col gap-1">
      {label && <p className="text-tiny caps text-muted">{label}</p>}
      <p className="title-md">{advisor.name}</p>
      <p className="text-small text-muted">{advisor.languages}</p>
      <TextLink to={`/advisors/${advisor.slug}`}>Meet {advisor.name.split(" ")[0]}</TextLink>
    </div>
  </div>
);
