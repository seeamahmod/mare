import { Link } from "react-router-dom";
import { credit, footerNav } from "../data/agency";
import { InstagramIcon, LinkedinIcon, YoutubeIcon } from "./icons";
import { Newsletter } from "./Newsletter";

const social = [
  { label: "Instagram front page (opens in a new tab)", href: "https://www.instagram.com/", Icon: InstagramIcon },
  { label: "LinkedIn front page (opens in a new tab)", href: "https://www.linkedin.com/", Icon: LinkedinIcon },
  { label: "YouTube front page (opens in a new tab)", href: "https://www.youtube.com/", Icon: YoutubeIcon },
];

export function Footer() {
  return (
    <footer data-section="10" className="bg-wine pt-16 pb-12 text-white lg:pt-24">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-14 lg:flex-row lg:gap-16">
          <div className="flex w-full max-w-[400px] flex-col gap-6">
            <p className="font-display text-[72px] leading-none font-semibold">Maré</p>
            <p className="text-body text-rose">A family real estate agency for Lisbon, Cascais and Comporta since 1998. AMI licence 4821.</p>
            <Newsletter />
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[repeat(3,minmax(0,160px))] desk:gap-x-16">
            {footerNav.map((column) => (
              <div key={column.title}>
                <h2 className="text-tiny caps text-rose">{column.title}</h2>
                <ul className="mt-2 lg:mt-[7px]">
                  {column.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="block py-2.5 font-medium underline-offset-4 hover:underline lg:py-[7px]">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-12 h-0.5 bg-white/20 lg:mt-16" />
        <div className="mt-10 flex flex-col-reverse justify-between gap-6 text-small text-rose md:flex-row md:items-start lg:mt-16">
          <div className="flex flex-col gap-2">
            <p>© 2026 Maré Homes, Lda. Mediação Imobiliária, AMI 4821. Rua das Flores 42, Lisboa.</p>
            <p>
              {credit}{" "}
              <Link to="/terms" className="inline-block min-h-6 text-white underline underline-offset-2">
                Terms of use
              </Link>
            </p>
          </div>
          <ul className="flex gap-5">
            {social.map(({ label, href, Icon }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="-m-[11px] block p-[11px] text-white transition-colors hover:text-rose">
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
