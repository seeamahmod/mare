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
  /** Page behind "About the area" */
  regionPath: string;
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
    regionPath: "/neighbourhoods/lisbon",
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
    regionPath: "/neighbourhoods/cascais",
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
    regionPath: "/neighbourhoods/comporta",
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
  {
    slug: "tomas-faria",
    name: "Tomás Faria",
    role: "Advisor · Ericeira",
    languages: "Portuguese, English, German",
    image: "tomas-faria",
    alt: "Tomás Faria in glasses, a white shirt and braces beside a sunny window",
    position: "50% 20%",
    region: "Ericeira and the surf coast",
    regionPath: "/neighbourhoods/ericeira",
    quote: "Everybody asks about the waves. I ask about the window frames, because salt gets there first.",
    bio: [
      "Tomás studied building physics in Stuttgart and came back with a German habit of measuring things. He brings a moisture meter to a first viewing and is not embarrassed about it.",
      "He looks after the coast north of Sintra: lane houses in the old town, flats on the cliff and the villages where the surfers buy once they have children.",
    ],
    helps: ["Homes exposed to wind and salt", "Working from home by the sea", "Buyers from Germany, Austria and Switzerland"],
    asks: [
      { question: "What do you always carry?", answer: "A moisture meter, a torch and a towel. In that order of importance." },
      { question: "When should I come?", answer: "In November, with rain from the west. A house that is dry then is dry." },
    ],
  },
  {
    slug: "helena-prata",
    name: "Helena Prata",
    role: "Senior advisor · Oeiras",
    languages: "Portuguese, English, French",
    image: "helena-prata",
    alt: "Helena Prata laughing in a pale blue cardigan in front of a bookcase",
    position: "40% 24%",
    region: "Oeiras and the river line",
    regionPath: "/neighbourhoods/oeiras",
    quote: "Tell me what time you need to leave for work. I can find the house from that.",
    bio: [
      "Helena taught geography for twenty-two years before she sold a single home. She still explains a street with a pencil sketch, and she still notices who has not said anything yet.",
      "Her clients are mostly families who want the sea and the school run on the same side of the road. She has lived in Paço de Arcos since 1989 and knows which streets flood and which only look as if they do.",
    ],
    helps: ["Families who commute to Lisbon", "Flats in well-run buildings", "Selling a family home after many years"],
    asks: [
      { question: "What do buyers forget?", answer: "To walk to the station with a bag. On the map it is always flat." },
      { question: "Best hour in Oeiras?", answer: "Seven in the evening on the seafront path. Half the town is there and nobody is in a hurry." },
    ],
  },
  {
    slug: "marta-lourenco",
    name: "Marta Lourenço",
    role: "Advisor · Sesimbra",
    languages: "Portuguese, English, Swedish",
    image: "marta-lourenco",
    alt: "Marta Lourenço smiling in a dark blue jumper on a bright street",
    position: "50% 45%",
    region: "Sesimbra and the Arrábida coast",
    regionPath: "/neighbourhoods/sesimbra",
    quote: "A slope gives you the view for nothing. Then it sends you the bill for the wall that holds it up.",
    bio: [
      "Marta grew up in Sesimbra, spent seven years with an engineering firm in Gothenburg and moved home when her father sold his boat. She reads a retaining wall the way other people read a menu.",
      "She covers the town, the villages behind it and the edge of the natural park, where a small extension can need two permissions and a good deal of patience.",
    ],
    helps: ["Hillside homes and sea views", "Plots beside the natural park", "Buyers from Sweden and the rest of the north"],
    asks: [
      { question: "How do you judge a sea view?", answer: "I look at the empty plot in front of it, and then at what may be built there." },
      { question: "Where do we have lunch?", answer: "Wherever the boats sold to that morning. I will call and ask." },
    ],
  },
  {
    slug: "duarte-sequeira",
    name: "Duarte Sequeira",
    role: "Advisor · Melides",
    languages: "Portuguese, English, Italian",
    image: "duarte-sequeira",
    alt: "Duarte Sequeira smiling in glasses and a loose white shirt",
    position: "50% 14%",
    region: "Melides and its hills",
    regionPath: "/neighbourhoods/melides",
    quote: "Before we talk about the pool, show me where the water comes from.",
    bio: [
      "Duarte ran a small farm hotel in Umbria for ten years, so he has already made most of the mistakes his clients are about to consider. He joined when Camila's visits south of Comporta began to fill whole weeks.",
      "He looks after country houses, plots and ruins around Melides. He owns two pairs of boots and will lend you the older pair.",
    ],
    helps: ["Country houses with land", "Wells, tracks and boundaries", "Buyers from Italy"],
    asks: [
      { question: "Your first question on a plot?", answer: "Who uses this track? If three people answer, we need a lawyer before lunch." },
      { question: "What surprises people?", answer: "The dark. You will see more stars than you know what to do with." },
    ],
  },
  {
    slug: "filipa-xavier",
    name: "Filipa Xavier",
    role: "Advisor · New developments",
    languages: "Portuguese, English, Mandarin",
    image: "filipa-xavier",
    alt: "Filipa Xavier in an olive blazer with her arms folded in a bright office",
    position: "50% 30%",
    region: "New homes on the whole coast",
    regionPath: "/new-developments",
    quote: "A render has never had a crack in it. I would rather show you the last building they finished.",
    bio: [
      "Filipa was born in Macau, grew up in Lisbon and worked on the builder's side of the table for eight years. She knows which clauses are standard and which ones only say they are.",
      "She follows every project we agree to sell from the licence to the last light switch, and visits each site on the first Friday of the month, with or without an invitation.",
    ],
    helps: ["Buying off plan and stage payments", "Checking a promoter's earlier work", "Buyers from Macau, Hong Kong and Singapore"],
    asks: [
      { question: "What should I ask a promoter?", answer: "For the phone number of someone who bought from them five years ago." },
      { question: "Favourite moment?", answer: "The day the scaffolding comes down and the street sees the building for the first time." },
    ],
  },
];

export const findAdvisor = (slug?: string) => advisors.find((advisor) => advisor.slug === slug);
