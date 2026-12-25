import { articles } from "./articles";
import { guideFaqs } from "./guide";
import { homes } from "./homes";

export const site = {
  name: "Maré",
  lang: "en",
  dir: "ltr" as const,
  locale: "en_GB",
  image: "/og.jpg",
};

export type PageMeta = {
  path: string;
  /** Unique, 30 to 60 characters, main keyword first */
  title: string;
  /** Unique, 110 to 160 characters */
  description: string;
  noindex?: boolean;
  /** Extra JSON-LD objects. Breadcrumbs are added by the pre-render script. */
  jsonLd?: object[];
};

const context = "https://schema.org";

const homeDescriptions: Record<string, string> = {
  "restored-palacete-alfama": "Four-bedroom palacete floor in Alfama with original azulejo panels, oak herringbone and a salon over the Tejo. See photos, facts and viewing times.",
  "glass-villa-quinta-da-marinha": "Five-bedroom glass villa under umbrella pines in Quinta da Marinha, Cascais, with an 18 m pool and a garage for three. See photos and facts.",
  "thatched-dune-house-carvalhal": "Three-bedroom thatched house in Carvalhal, Comporta, with a cedar deck, wood stove and a sand path to the beach. Photos, facts and viewings.",
  "chiado-penthouse": "Top-floor penthouse in Chiado, Lisbon: three bedrooms, two balconies, a private lift landing and a clear view to the 25 de Abril bridge.",
  "clifftop-villa-guincho": "Single-storey villa above Guincho, Cascais, with four suites, an infinity pool to the west and a courtyard sheltered from the wind.",
  "seafront-apartment-monte-estoril": "Two-bedroom seafront apartment in Monte Estoril with a 24 m² arched terrace, garage space and the train to Lisbon four minutes away.",
  "garden-courtyard-townhouse-principe-real": "Walled five-bedroom townhouse in Príncipe Real, Lisbon, around a 90 m² courtyard with a working fountain, an annexe and a roof terrace.",
  "sunlit-apartment-estrela": "Two-bedroom 1930s apartment beside the Estrela garden in Lisbon, with 3.2 m ceilings, original parquet and sun on both sides of the day.",
  "white-villa-birre": "Five-bedroom family villa in Birre, Cascais, with a salt-water pool, playroom and top-floor suite, ten minutes from international schools.",
  "concrete-beach-house-pego": "Four-bedroom concrete and cedar house behind the first dune at Pego, Comporta, with an olive tree courtyard and a boardwalk to the beach.",
  "blue-tile-cottage-comporta": "Two-bedroom village cottage in Comporta with its original blue tile skirting, a new roof and a walled 60 m² patio with bougainvillea.",
  "quinta-with-lemon-pool-sintra": "Five-bedroom stone quinta near Sintra with a hectare of olives and lemons, a spring-fed pool and a dining room in the old greenhouse.",
  "terracotta-cottage-colares": "Three-bedroom terracotta cottage among the vines of Colares, Sintra, with lime plaster rooms and a kitchen garden near the beach.",
  "olive-estate-sintra": "Seven-suite walled estate in Várzea de Sintra with a private chapel, two gate cottages, a tennis court and an avenue of 62 olive trees.",
};
const homeTitles: Record<string, string> = {
  "restored-palacete-alfama": "Restored palacete in Alfama, Lisbon",
  "glass-villa-quinta-da-marinha": "Glass villa in Quinta da Marinha, Cascais",
  "thatched-dune-house-carvalhal": "Thatched dune house in Carvalhal, Comporta",
  "chiado-penthouse": "Three-bedroom penthouse in Chiado, Lisbon",
  "clifftop-villa-guincho": "Clifftop villa with pool in Guincho, Cascais",
  "seafront-apartment-monte-estoril": "Seafront apartment in Monte Estoril, Cascais",
  "garden-courtyard-townhouse-principe-real": "Courtyard townhouse in Príncipe Real, Lisbon",
  "sunlit-apartment-estrela": "Two-bedroom apartment in Estrela, Lisbon",
  "white-villa-birre": "Five-bedroom family villa in Birre, Cascais",
  "concrete-beach-house-pego": "Concrete beach house at Pego, Comporta",
  "blue-tile-cottage-comporta": "Blue-tiled cottage in Comporta village",
  "quinta-with-lemon-pool-sintra": "Quinta with olive groves and pool, Sintra",
  "terracotta-cottage-colares": "Terracotta cottage in Colares, Sintra",
  "olive-estate-sintra": "Walled olive estate in Várzea de Sintra",
};
const articleMeta: Record<string, [title: string, description: string]> = {
  "lisbon-property-prices-2027": ["Lisbon property prices in 2027 by district", "Alfama, Estrela and Príncipe Real compared by price per m² and days on the market, with five tips for buying in Lisbon in 2027. Illustrative figures."],
  "restoring-a-pre-1950-townhouse": ["Restoring a Lisbon townhouse with azulejos", "How to renovate a pre-1950 townhouse and keep its tiles: licences for façade azulejos, repair methods, illustrative costs per m² and who to hire."],
  "transfer-tax-for-non-residents": ["Portugal IMT for non-residents: the 7.5% rate", "Who pays the flat 7.5% IMT on homes in Portugal since May 2026, the three exceptions, how the refund works and an example at €450,000."],
  "what-the-cpcv-commits-you-to": ["CPCV in Portugal: what you really sign", "What the Portuguese promissory contract commits you to, how the deposit works and five clauses to read twice before you send any money."],
  "how-to-view-a-home-by-video": ["Video viewing of a home: a twelve-point route", "How to view a property by live video and trust what you see: a twelve-point route from the street to the fuse box, plus what video cannot show."],
  "cascais-or-comporta": ["Cascais or Comporta: where to buy a home", "Cascais or Comporta? A practical comparison of trains, schools, shops, building rules and beaches for anyone choosing between town and dunes."],
};

/** One entry per real URL. The build pre-renders each one and lists it in the sitemap. */
export const pages: PageMeta[] = [
  { path: "/", title: "Luxury homes for sale in Lisbon and Cascais | Maré", description: "Townhouses in Alfama, villas in Cascais and dune houses in Comporta. Maré is a concept for a family real estate agency on the Lisbon coast." },
  {
    path: "/buy",
    title: "Homes for sale in Lisbon, Cascais and Comporta | Maré",
    description: "Browse apartments, townhouses and villas in Lisbon, Cascais, Comporta and Sintra. Filter by area, type, budget and bedrooms, then book a viewing.",
    jsonLd: [{ "@context": context, "@type": "ItemList", itemListElement: homes.map((home, index) => ({ "@type": "ListItem", position: index + 1, name: home.title })) }],
  },
  ...homes.map((home) => ({ path: `/buy/${home.slug}`, title: `${homeTitles[home.slug]} | Maré`, description: homeDescriptions[home.slug] })),
  { path: "/neighbourhoods", title: "Where to live near Lisbon: four areas compared | Maré", description: "Lisbon, Cascais, Comporta and Sintra side by side: average prices, travel times and who each place suits, with homes on show in every area." },
  { path: "/neighbourhoods/lisbon", title: "Living in Lisbon: districts and homes | Maré", description: "Buying a home in Lisbon: Alfama, Chiado, Príncipe Real and Estrela compared, with notes on hills, lifts, schools and what winter feels like." },
  { path: "/neighbourhoods/cascais", title: "Living in Cascais: homes, schools and beaches | Maré", description: "Buying a home in Cascais: the train, the sailing, international schools and the best streets, from the old town to Birre and Quinta da Marinha." },
  { path: "/neighbourhoods/comporta", title: "Living in Comporta: dune houses and villages | Maré", description: "Buying a home in Comporta: villages, building limits, ferries and seasons, with dune houses and cottages in Carvalhal, Pego and Brejos." },
  { path: "/neighbourhoods/sintra", title: "Living in Sintra: quintas, vines and hills | Maré", description: "Buying a home in Sintra: old quintas, misty slopes and sunny valleys, with advice on climate, land registry checks and the way into Lisbon." },
  { path: "/new-developments", title: "New developments in Lisbon and Cascais | Maré", description: "Three new projects in Birre, Estrela and Carvalhal with sizes, prices and handover dates, and a plain guide to buying a home off plan." },
  { path: "/sell", title: "Sell your home in Lisbon or Cascais | Maré", description: "Request a free valuation, see how we sell a home week by week and find out which six documents to collect before the first buyer visits." },
  {
    path: "/buying-guide",
    title: "Buying property in Portugal: guide and costs | Maré",
    description: "NIF, CPCV, IMT and escritura explained in plain English, with a tax estimator based on the 2026 tables and links to the official sources.",
    jsonLd: [{ "@context": context, "@type": "FAQPage", mainEntity: guideFaqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }],
  },
  { path: "/advisors", title: "Real estate advisors in Lisbon and Cascais | Maré", description: "Meet Inês, Rui and Camila, the three advisors who look after buyers in Lisbon, Cascais and Comporta in Portuguese, English and more." },
  { path: "/advisors/ines-carvalho", title: "Inês Carvalho, property advisor in Lisbon | Maré", description: "Inês Carvalho founded the agency in 1998 and helps buyers of palacetes, tiled flats and Sintra quintas in Portuguese, English and French." },
  { path: "/advisors/rui-monteiro", title: "Rui Monteiro, property advisor in Cascais | Maré", description: "Rui Monteiro helps families move to Cascais, often by live video from abroad. He speaks Portuguese, English and Dutch and films the boiler." },
  { path: "/advisors/camila-rocha", title: "Camila Rocha, property advisor in Comporta | Maré", description: "Camila Rocha is a landscape architect by training and looks after dune houses, plots and cottages from Tróia to Melides in three languages." },
  { path: "/journal", title: "Journal: buying property in Portugal | Maré", description: "Market notes, tax changes, renovation advice and practical guides for people buying a home in Lisbon, Cascais or Comporta, by our advisors." },
  ...articles.map((article) => {
    const [title, description] = articleMeta[article.slug];
    return {
      path: `/journal/${article.slug}`,
      title: `${title} | Maré`,
      description,
      jsonLd: [{ "@context": context, "@type": "Article", headline: article.title, datePublished: article.date, articleSection: article.category, author: { "@type": "Organization", name: site.name } }],
    };
  }),
  { path: "/about", title: "About Maré, a family agency in Lisbon since 1998", description: "Maré means tide. Read how a one-desk office on Rua das Flores became a small family agency for Lisbon, Cascais and Comporta, and how we work." },
  { path: "/careers", title: "Real estate jobs in Lisbon and Cascais | Maré", description: "Three open roles in a small agency: buyer advisor in Cascais, photographer for Lisbon and Comporta, and client coordinator in the Lisbon office." },
  { path: "/contact", title: "Contact our Lisbon property office | Maré", description: "Write to our advisors about buying, selling or new developments, or find the way to the office on Rua das Flores by metro, train or on foot." },
  { path: "/book-a-viewing", title: "Book a property viewing in Lisbon | Maré", description: "Choose a home, a date and a time, then see it in person or on a live video tour. Viewings run from Monday to Saturday along the Lisbon coast." },
  { path: "/privacy", title: "Privacy: no cookies, nothing stored | Maré", description: "This concept website sets no cookies and has no trackers. Its forms check your answers in the browser and never send or store what you type." },
  { path: "/terms", title: "Terms of use for this concept website | Maré", description: "Maré is a design concept and not a real estate agency. Read how to treat the listings, prices, tax guide and appointments shown on this site." },
];

export const notFound: PageMeta = {
  path: "/404",
  title: "Page not found | Maré",
  description: "This page does not exist or has moved.",
  noindex: true,
};

export const metaFor = (pathname: string) => pages.find((page) => page.path === (pathname.replace(/\/+$/, "") || "/")) ?? notFound;
