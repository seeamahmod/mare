import { Link } from "react-router-dom";
import { HeroSearch } from "../components/HeroSearch";
import { Img } from "../components/Img";
import { Eyebrow } from "../components/ui";

const stats = [
  { value: "312", label: "homes for sale" },
  { value: "27", label: "years in Lisbon" },
  { value: "9", label: "languages spoken" },
];

export function Hero() {
  return (
    <section data-section="01" className="relative -mt-[76px] bg-white pt-[104px] pb-16 lg:-mt-[108px] lg:pt-[136px] lg:pb-24">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-14 lg:flex-row lg:gap-10">
          <div className="flex w-full flex-col gap-7 lg:max-w-[580px] lg:gap-8">
            <Eyebrow numeral="I.">Lisbon · Cascais · Comporta</Eyebrow>
            <h1 className="display-hero">Luxury homes for sale on the Lisbon coast</h1>
            <p className="max-w-[500px] text-lead text-muted">
              Townhouses in Alfama, villas in Cascais and dune houses in Comporta, shown by a family agency that has sold homes here since 1998.
            </p>
            <HeroSearch />
            <dl className="grid grid-cols-[auto_auto_auto] justify-between gap-x-3 sm:flex sm:justify-start sm:gap-12">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse gap-0.5">
                  <dt className="text-small text-muted">{stat.label}</dt>
                  <dd data-count="" className="font-display text-[44px] leading-none font-semibold text-wine">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex shrink-0 items-end gap-4 sm:gap-6 lg:mt-[7px] lg:w-[46%] lg:self-start desk:w-[560px]">
            <div className="arch relative h-[460px] flex-[360] overflow-clip bg-blush sm:h-[640px]" data-parallax-img="0.9">
              <div className="tide-fill absolute inset-0">
                <Img
                  name="chiado-living-room"
                  alt="Chiado living room over the river, with open balcony doors and a linen sofa"
                  sizes="(min-width: 1366px) 440px, 66vw"
                  priority
                  className="absolute inset-0 size-full"
                />
              </div>
              <Link to="/buy/chiado-penthouse" data-parallax="1.12" className="group absolute bottom-6 left-4 flex w-[calc(100%-32px)] max-w-[240px] flex-col gap-0.5 bg-white p-4 sm:left-6">
                <span className="text-tiny caps text-wine">New this week</span>
                <span className="font-display text-[22px] leading-[1.1] font-semibold underline-offset-4 group-hover:underline">Chiado penthouse · €2.4m</span>
              </Link>
            </div>
            <div className="arch relative h-[270px] flex-[176] overflow-clip bg-blush sm:h-[380px]" data-parallax="1.08">
              <div className="tide-fill tide-fill-late absolute inset-0">
                <Img name="cascais-pool-sunset" alt="Cascais villa pool at sunset" sizes="(min-width: 1366px) 260px, 34vw" eager className="absolute inset-0 size-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
