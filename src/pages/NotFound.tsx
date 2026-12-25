import { Frame } from "../components/Img";
import { ButtonLink, TextLink } from "../components/ui";

export const NotFound = () => (
  <section className="wrap section-b grid items-center gap-12 pt-10 lg:grid-cols-[1fr_440px] lg:gap-24">
    <div className="flex flex-col items-start gap-8">
      <p className="font-display text-[44px] leading-none font-medium text-wine italic">404</p>
      <h1 className="display-hero">The tide took this page</h1>
      <p className="max-w-[480px] text-lead text-muted">It may have moved, or it was never here. The homes are still where we left them.</p>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <ButtonLink to="/buy">See homes for sale</ButtonLink>
        <TextLink to="/">Go to the home page</TextLink>
      </div>
    </div>
    <Frame name="comporta-boardwalk" alt="Boardwalk through dunes to an empty beach at sunset" sizes="(min-width: 1024px) 860px, 160vw" className="arch h-[420px] lg:h-[600px]" />
  </section>
);
