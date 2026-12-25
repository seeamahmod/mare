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
  "blue-door-house-ericeira": "Two-bedroom lane house in the old town of Ericeira with lime plaster walls, a hall for wet surfboards and the fishing beach five minutes away.",
  "cliff-terrace-flat-ericeira": "Three-bedroom flat above Praia do Sul in Ericeira with a sheltered 38 m² stone terrace and a balcony along every bedroom. Photos and facts.",
  "white-house-santo-amaro": "Four-bedroom family house in Santo Amaro de Oeiras with a level garden, a double-height living room and the train eight minutes away on foot.",
  "deep-balcony-apartment-paco-de-arcos": "Two-bedroom apartment in Paço de Arcos, Oeiras, with a 21 m² covered balcony, a shared pool, two garage spaces and a lift.",
  "arched-villa-over-the-bay-sesimbra": "Four-suite villa above the bay of Sesimbra with a south-facing 14 m pool, shaded terraces and retaining walls surveyed in 2026.",
  "sea-balcony-flat-sesimbra": "Two-bedroom first-floor flat in the old town of Sesimbra with a balcony facing the bay, a cellar and the fish market five minutes away.",
  "earth-villa-melides": "Four-bedroom earth-coloured villa on 2.1 hectares in the hills of Melides, with a vaulted kitchen, guest wing, borehole and dry garden.",
  "olive-farmhouse-melides": "Three-bedroom farmhouse near the Melides lagoon with old beams, a working bread oven, a stone patio and olive trees on a plot of 3,400 m².",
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
  "blue-door-house-ericeira": "Blue-door house in Ericeira old town",
  "cliff-terrace-flat-ericeira": "Sea terrace flat at Praia do Sul, Ericeira",
  "white-house-santo-amaro": "Family house in Santo Amaro de Oeiras",
  "deep-balcony-apartment-paco-de-arcos": "Balcony apartment in Paço de Arcos, Oeiras",
  "arched-villa-over-the-bay-sesimbra": "Villa with pool above Sesimbra bay",
  "sea-balcony-flat-sesimbra": "Sea balcony flat in Sesimbra old town",
  "earth-villa-melides": "Earth villa with land in Melides",
  "olive-farmhouse-melides": "Olive farmhouse near Melides lagoon",
};
const articleMeta: Record<string, [title: string, description: string]> = {
  "lisbon-property-prices-2027": ["Lisbon property prices in 2027 by district", "Alfama, Estrela and Príncipe Real compared by price per m² and days on the market, with five tips for buying in Lisbon in 2027. Illustrative figures."],
  "restoring-a-pre-1950-townhouse": ["Restoring a Lisbon townhouse with azulejos", "How to renovate a pre-1950 townhouse and keep its tiles: licences for façade azulejos, repair methods, illustrative costs per m² and who to hire."],
  "transfer-tax-for-non-residents": ["Portugal IMT for non-residents: the 7.5% rate", "Who pays the flat 7.5% IMT on homes in Portugal since May 2026, the three exceptions, and a worked example at €450,000."],
  "what-the-cpcv-commits-you-to": ["CPCV in Portugal: what you really sign", "What the Portuguese promissory contract commits you to, how the deposit works and five clauses to read twice before you send any money."],
  "how-to-view-a-home-by-video": ["Video viewing of a home: a twelve-point route", "How to view a property by live video and trust what you see: a twelve-point route from the street to the fuse box, plus what video cannot show."],
  "cascais-or-comporta": ["Cascais or Comporta: where to buy a home", "Cascais or Comporta? A practical comparison of trains, schools, shops, building rules and beaches for anyone choosing between town and dunes."],
  "how-to-read-an-energy-certificate": ["Portuguese energy certificate explained", "What the letters A+ to F mean on a Portuguese energy certificate, how long it lasts, what it leaves out and how to use its list of repairs."],
  "mortgage-in-portugal-from-abroad": ["Mortgage in Portugal for buyers abroad", "How much Portuguese banks may lend to buyers who live abroad, the 80% and 90% ceilings, the 45% income limit and the papers to collect first."],
};

/** One entry per real URL. The build pre-renders each one and lists it in the sitemap. */
const topics: PageMeta[] = [
  { path: "/", title: "Luxury homes for sale in Lisbon and Cascais", description: "Townhouses in Alfama, villas in Cascais and dune houses in Comporta. Maré is a concept for a family real estate agency on the Lisbon coast." },
  {
    path: "/buy",
    title: "Homes for sale in Lisbon, Cascais and Comporta",
    description: "Browse apartments, townhouses and villas in eight places from Ericeira to Melides. Filter by area, type, budget and bedrooms, then book a viewing.",
    jsonLd: [{ "@context": context, "@type": "ItemList", itemListElement: homes.map((home, index) => ({ "@type": "ListItem", position: index + 1, name: home.title })) }],
  },
  ...homes.map((home) => ({ path: `/buy/${home.slug}`, title: homeTitles[home.slug], description: homeDescriptions[home.slug] })),
  { path: "/neighbourhoods", title: "Where to live near Lisbon: 8 areas compared", description: "From Ericeira to Melides, eight places near Lisbon side by side: average prices, travel times and who each one suits, with homes on show in all of them." },
  { path: "/neighbourhoods/lisbon", title: "Living in Lisbon: districts and homes", description: "Buying a home in Lisbon: Alfama, Chiado, Príncipe Real and Estrela compared, with notes on hills, lifts, schools and what winter feels like." },
  { path: "/neighbourhoods/cascais", title: "Living in Cascais: homes, schools and beaches", description: "Buying a home in Cascais: the train, the sailing, international schools and the best streets, from the old town to Birre and Quinta da Marinha." },
  { path: "/neighbourhoods/comporta", title: "Living in Comporta: dune houses and villages", description: "Buying a home in Comporta: villages, building limits, ferries and seasons, with dune houses and cottages in Carvalhal, Pego and Brejos." },
  { path: "/neighbourhoods/sintra", title: "Living in Sintra: quintas, vines and hills", description: "Buying a home in Sintra: old quintas, misty slopes and sunny valleys, with advice on climate, land registry checks and the way into Lisbon." },
  { path: "/neighbourhoods/ericeira", title: "Living in Ericeira: surf, lanes and homes", description: "Buying a home in Ericeira: the old town, Praia do Sul, Foz do Lizandro and Ribamar compared, with notes on buses, waves, salt and wind." },
  { path: "/neighbourhoods/oeiras", title: "Living in Oeiras: homes on the river line", description: "Buying a home in Oeiras: Santo Amaro, Paço de Arcos, Caxias and the centre, with trains to Lisbon, the seafront path and the school run." },
  { path: "/neighbourhoods/sesimbra", title: "Living in Sesimbra: bay, castle and hills", description: "Buying a home in Sesimbra: the old town, Castelo, Meco and Azóia, with advice on slopes, sea views and the rules of the Arrábida park." },
  { path: "/neighbourhoods/melides", title: "Living in Melides: land, lagoon and hills", description: "Buying a home in Melides: village houses, cork hills and the lagoon, with plain advice on boreholes, dirt roads, licences and distances." },
  { path: "/new-developments", title: "New developments in Lisbon and Cascais", description: "Three new projects in Birre, Estrela and Carvalhal with sizes, prices and handover dates, and a plain guide to buying a home off plan." },
  { path: "/sell", title: "Sell your home in Lisbon or Cascais", description: "Request a free valuation, see how we sell a home week by week and find out which six documents to collect before the first buyer visits." },
  {
    path: "/buying-guide",
    title: "Buying property in Portugal: guide and costs",
    description: "NIF, CPCV, IMT and escritura explained in plain English, with a tax estimator based on the 2026 tables and links to the official sources.",
    jsonLd: [{ "@context": context, "@type": "FAQPage", mainEntity: guideFaqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }],
  },
  { path: "/advisors", title: "Real estate advisors in Lisbon and Cascais", description: "Meet the eight advisors who look after buyers from Ericeira to Melides. Together they speak nine languages, and you keep the same one to the end." },
  { path: "/advisors/ines-carvalho", title: "Inês Carvalho, property advisor in Lisbon", description: "Inês Carvalho founded the agency in 1998 and helps buyers of palacetes, tiled flats and Sintra quintas in Portuguese, English and French." },
  { path: "/advisors/rui-monteiro", title: "Rui Monteiro, property advisor in Cascais", description: "Rui Monteiro helps families move to Cascais, often by live video from abroad. He speaks Portuguese, English and Dutch and films the boiler." },
  { path: "/advisors/camila-rocha", title: "Camila Rocha, property advisor in Comporta", description: "Camila Rocha is a landscape architect by training and looks after dune houses, plots and cottages from Tróia to Melides in three languages." },
  { path: "/advisors/tomas-faria", title: "Tomás Faria, property advisor in Ericeira", description: "Tomás Faria studied building physics and looks after homes on the surf coast around Ericeira. He speaks Portuguese, English and German." },
  { path: "/advisors/helena-prata", title: "Helena Prata, property advisor in Oeiras", description: "Helena Prata, a former geography teacher, helps families find homes along the river line in Oeiras in Portuguese, English and French." },
  { path: "/advisors/marta-lourenco", title: "Marta Lourenço, advisor in Sesimbra", description: "Marta Lourenço grew up in Sesimbra and advises on hillside homes, sea views and plots near the Arrábida park. She also speaks Swedish." },
  { path: "/advisors/duarte-sequeira", title: "Duarte Sequeira, advisor in Melides", description: "Duarte Sequeira looks after country houses, plots and ruins around Melides, from boreholes to boundaries. He also speaks Italian." },
  { path: "/advisors/filipa-xavier", title: "Filipa Xavier, new developments advisor", description: "Filipa Xavier follows our new developments from licence to handover and explains stage payments in Portuguese, English and Mandarin." },
  { path: "/journal", title: "Journal: buying property in Portugal", description: "Market notes, tax changes, renovation advice and practical guides for people buying a home in Lisbon, Cascais or Comporta, by our advisors." },
  ...articles.map((article) => {
    const [title, description] = articleMeta[article.slug];
    return {
      path: `/journal/${article.slug}`,
      title: title,
      description,
      jsonLd: [{ "@context": context, "@type": "Article", headline: article.title, datePublished: article.date, articleSection: article.category, author: { "@type": "Organization", name: site.name } }],
    };
  }),
  { path: "/about", title: "About us, a family agency in Lisbon since 1998", description: "Maré means tide. Read how a one-desk office on Rua das Flores became a small family agency for Lisbon, Cascais and Comporta, and how we work." },
  { path: "/careers", title: "Real estate jobs in Lisbon and Cascais", description: "Three open roles in a small agency: buyer advisor in Cascais, photographer for Lisbon and Comporta, and client coordinator in the Lisbon office." },
  { path: "/contact", title: "Contact our Lisbon property office", description: "Write to our advisors about buying, selling or new developments, or find the way to the office on Rua das Flores by metro, train or on foot." },
  { path: "/book-a-viewing", title: "Book a property viewing in Lisbon", description: "Choose a home, a date and a time, then see it in person or on a live video tour. Viewings run from Monday to Saturday along the Lisbon coast." },
  { path: "/privacy", title: "Privacy: no cookies, nothing stored", description: "This concept website sets no cookies and has no trackers. Its forms check your answers in the browser and never send or store what you type." },
  { path: "/terms", title: "Terms of use for this concept website", description: "Maré is a design concept and not a real estate agency. Read how to treat the listings, prices, tax guide and appointments shown on this site." },
];

/** The browser tab always starts with the site name. */
const named = (page: PageMeta): PageMeta => ({ ...page, title: `${site.name} | ${page.title}` });

export const pages = topics.map(named);

export const notFound = named({
  path: "/404",
  title: "Page not found",
  description: "This page does not exist or has moved.",
  noindex: true,
});

export const metaFor = (pathname: string) => pages.find((page) => page.path === (pathname.replace(/\/+$/, "") || "/")) ?? notFound;
