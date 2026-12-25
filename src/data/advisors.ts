import type { ImageName } from "./images";

export type Advisor = {
  slug: string;
  name: string;
  role: string;
  languages: string;
  image: ImageName;
  alt: string;
  position: string;
  region: string;
  regionSlug: string;
  quote: string;
  bio: string[];
  helps: string[];
  asks: { question: string; answer: string }[];
};

export const advisors: Advisor[] = [
  {
    slug: "ines-carvalho",
    name: "Inês Carvalho",
    role: "Founding partner · Lisbon",
    languages: "Portuguese, English, French",
    image: "ines-carvalho",
    alt: "Inês Carvalho in a camel blazer in a Lisbon apartment",
    position: "50% 32%",
    region: "Lisbon and Sintra",
    regionSlug: "lisbon",
    quote: "I would rather lose a sale in week two than have a client call me about the roof in year two.",
    bio: [
      "Inês opened the office on Rua das Flores in 1998 with one desk and a borrowed key cabinet. She still visits every Lisbon home before it is listed, usually on a rainy morning, because that is when buildings tell the truth.",
      "She looks after buyers of older homes: palacetes, tiled flats and Sintra quintas with three staircases. French clients tend to find her first.",
    ],
    helps: ["Period homes and restored buildings", "Buying from France, Belgium and Switzerland", "Reading old land registry entries"],
    asks: [
      { question: "What do you check first?", answer: "The stairwell. If the neighbours look after what they share, they look after the rest." },
      { question: "Your favourite street?", answer: "Rua do Século, on a weekday, going down." },
    ],
  },
  {
    slug: "rui-monteiro",
    name: "Rui Monteiro",
    role: "Senior advisor · Cascais",
    languages: "Portuguese, English, Dutch",
    image: "rui-monteiro",
    alt: "Rui Monteiro in a navy jacket on a terrace above the city",
    position: "50% 32%",
    region: "Cascais and Estoril",
    regionSlug: "cascais",
    quote: "On video I film the boiler, the street and the view behind me. Everyone else has already shown you the kitchen.",
    bio: [
      "Rui grew up above his parents' café in Cascais and spent eleven years working in Rotterdam before he came home. He knows what a buyer from the north worries about, because he once had the same list.",
      "Most of his clients buy with the help of live video. He walks the home slowly, opens every cupboard and goes back at night to record the noise.",
    ],
    helps: ["Family villas near international schools", "Video viewings and remote purchases", "Moves from the Netherlands and the UK"],
    asks: [
      { question: "What surprises Dutch buyers?", answer: "That houses here can be colder inside than outside in January. I always ask about the windows." },
      { question: "Where do you take visitors?", answer: "The market first, then the lighthouse. By then I know if they want town or trees." },
    ],
  },
  {
    slug: "camila-rocha",
    name: "Camila Rocha",
    role: "Advisor · Comporta",
    languages: "Portuguese, English, Spanish",
    image: "camila-rocha",
    alt: "Camila Rocha smiling beside a white wall with bougainvillea and the sea behind",
    position: "50% 32%",
    region: "Comporta and the Alentejo coast",
    regionSlug: "comporta",
    quote: "In Comporta you are buying a plan and a protection zone as much as a house. We read those first.",
    bio: [
      "Camila trained as a landscape architect in Évora and moved to Carvalhal for one summer that has now lasted nine years. She joined Maré to look after homes between Tróia and Melides.",
      "She walks plots with the municipal plan in her bag and will tell you, politely, when a dream extension is not going to happen.",
    ],
    helps: ["Dune houses and village cottages", "Plots, plans and building limits", "Finding caretakers and builders"],
    asks: [
      { question: "Best month to visit?", answer: "October. If you still love it with half the restaurants shut, buy." },
      { question: "First thing to budget for?", answer: "Good insect screens. The rice fields are beautiful and very much alive." },
    ],
  },
];

export const findAdvisor = (slug?: string) => advisors.find((advisor) => advisor.slug === slug);
