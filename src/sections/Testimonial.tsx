import { Frame } from "../components/Img";

export function Testimonial() {
  return (
    <section data-section="07" aria-label="What our buyers say" className="section-b bg-white">
      <div className="wrap">
        <figure className="flex flex-col bg-blush lg:h-[520px] lg:flex-row">
          <Frame name="breakfast-terrace" alt="Anna and Pieter having breakfast on their Cascais terrace" sizes="(min-width: 1024px) 800px, 130vw" parallax={0.92} className="h-[320px] sm:h-[440px] lg:h-full lg:w-[44%] desk:w-[560px]" />
          <div className="flex flex-1 flex-col justify-between gap-8 p-7 sm:p-12 lg:p-16">
            <span aria-hidden="true" className="h-[58px] font-display text-[96px] leading-[0.6] font-semibold text-wine">
              “
            </span>
            <blockquote className="max-w-[512px] font-display text-[clamp(1.625rem,1.2rem+1.6vw,2.25rem)] leading-[1.2] font-medium italic">
              We bought our Cascais house from Amsterdam without seeing it twice. Rui filmed every room, found the lawyer and even sorted the electricity contract.
            </blockquote>
            <figcaption className="flex flex-col gap-1">
              <span className="font-semibold">Anna & Pieter de Vries</span>
              <span className="text-small text-muted">Moved from Amsterdam to Cascais in 2025</span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
