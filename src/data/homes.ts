import type { ImageName } from "./images";

export const locations = ["Lisbon", "Cascais", "Comporta", "Sintra"] as const;
export const homeTypes = ["Apartment", "Townhouse", "Villa", "House"] as const;
export type Location = (typeof locations)[number];
export type HomeType = (typeof homeTypes)[number];

export type Photo = { image: ImageName; alt: string; position?: string };

export type Home = {
  slug: string;
  title: string;
  location: Location;
  area: string;
  type: HomeType;
  price: number;
  beds: number;
  baths: number;
  size: number;
  tag?: string;
  advisor: "ines-carvalho" | "rui-monteiro" | "camila-rocha";
  photos: [Photo, Photo, Photo];
  summary: string;
  story: string[];
  features: string[];
  facts: { label: string; value: string }[];
  street: string;
};

export const homes: Home[] = [
  {
    slug: "restored-palacete-alfama",
    title: "Restored palacete with river views",
    location: "Lisbon",
    area: "Alfama",
    type: "Townhouse",
    price: 1850000,
    beds: 4,
    baths: 3,
    size: 286,
    tag: "New",
    advisor: "ines-carvalho",
    photos: [
      { image: "alfama-palacete", alt: "Empty salon with blue azulejo panels, a stucco ceiling and a tall window over the river" },
      { image: "tall-window-room", alt: "Bare room with a tall paned window throwing light on the wall" },
      { image: "marble-basin", alt: "Marble washbasin with brass taps under a round mirror" },
    ],
    summary: "Four bedrooms on two floors of an 18th-century palacete, with the original blue tile panels still on the salon walls.",
    story: [
      "The salon faces south over the Tejo. Its azulejo panels were lifted, cleaned and reset during the last restoration, and the oak herringbone floor was relaid on a new acoustic base.",
      "Bedrooms sit at the back, over a quiet courtyard. The kitchen is plain on purpose: the owners left the plumbing, ventilation and wiring in place so you can choose your own.",
    ],
    features: ["Original azulejo panels", "River-facing salon", "Oak herringbone floors", "Shared courtyard with a lemon tree", "Storage room on the ground floor"],
    facts: [
      { label: "Floor", value: "2nd and 3rd of 3" },
      { label: "Built", value: "1780s, restored 2023" },
      { label: "Energy rating", value: "C" },
      { label: "Outdoor space", value: "Shared courtyard" },
      { label: "Parking", value: "Rented space, 4 min walk" },
    ],
    street: "Alfama is steep and mostly closed to through traffic. The nearest metro is Santa Apolónia, and taxis can reach the front door.",
  },
  {
    slug: "glass-villa-quinta-da-marinha",
    title: "Glass-walled villa in a pine garden",
    location: "Cascais",
    area: "Quinta da Marinha",
    type: "Villa",
    price: 3400000,
    beds: 5,
    baths: 5,
    size: 512,
    tag: "Sea breeze",
    advisor: "rui-monteiro",
    photos: [
      { image: "pine-garden-villa", alt: "White modern villa with glass walls, a long pool and tall umbrella pines" },
      { image: "stone-living-room", alt: "Low sofas and a stone table in a glass-walled living room at sunset" },
      { image: "stone-bath", position: "50% 82%", alt: "Freestanding stone bath in a calm plaster bathroom" },
    ],
    summary: "Five en-suite bedrooms above an open ground floor that slides away on three sides, under pines older than the house.",
    story: [
      "The architect kept eleven umbrella pines and drew the house around them. Upstairs, every bedroom opens to one long balcony; downstairs, the glass disappears into the walls and the pool becomes part of the living room.",
      "The Atlantic is a ten-minute walk through the trees. You hear it at night and smell it by morning, which is where the sea breeze note comes from.",
    ],
    features: ["Heated 18 m pool", "Eleven protected umbrella pines", "Garage for three cars", "Solar panels with battery", "Staff room with its own entrance"],
    facts: [
      { label: "Plot", value: "1,640 m²" },
      { label: "Built", value: "2019" },
      { label: "Energy rating", value: "A" },
      { label: "Outdoor space", value: "Garden, pool, balcony" },
      { label: "Parking", value: "Garage for 3" },
    ],
    street: "Quinta da Marinha is a low, green estate between the golf course and the Guincho road, about ten minutes by car from Cascais station.",
  },
  {
    slug: "thatched-dune-house-carvalhal",
    title: "Thatched dune house near the beach",
    location: "Comporta",
    area: "Carvalhal",
    type: "House",
    price: 2150000,
    beds: 3,
    baths: 3,
    size: 198,
    tag: "Off-market",
    advisor: "camila-rocha",
    photos: [
      { image: "dune-house", alt: "Whitewashed house with a thatched roof, timber deck and pines at dusk" },
      { image: "long-table-room", alt: "Bright open room with a long wooden table, window seat and woven lamps" },
      { image: "linen-bedroom", alt: "Pale linen bed under a small paned window with gauze curtains" },
    ],
    summary: "Whitewashed walls, a reed roof and a timber deck that runs straight into the sand.",
    story: [
      "The house follows the shape of the old rice workers' cabins: one long room for cooking and eating, bedrooms at either end, and shade on the west side where the evenings happen.",
      "The thatch was renewed three years ago by a crew from Alcácer do Sal. Nothing on the plot is watered except the herb bed, so the garden is the dune itself.",
    ],
    features: ["Reed roof renewed in 2023", "Cedar deck with outdoor shower", "Wood stove", "Sand path to the beach", "Sold with the furniture if you want it"],
    facts: [
      { label: "Plot", value: "1,100 m²" },
      { label: "Built", value: "2008" },
      { label: "Energy rating", value: "B" },
      { label: "Outdoor space", value: "Deck and dune garden" },
      { label: "Parking", value: "2 cars on the plot" },
    ],
    street: "Carvalhal has a bakery, a small market and a pharmacy. The beach is a flat fifteen-minute walk or four minutes by bike.",
  },
  {
    slug: "chiado-penthouse",
    title: "Chiado penthouse over the rooftops",
    location: "Lisbon",
    area: "Chiado",
    type: "Apartment",
    price: 2400000,
    beds: 3,
    baths: 3,
    size: 214,
    tag: "New this week",
    advisor: "ines-carvalho",
    photos: [
      { image: "chiado-living-room", alt: "Living room with a linen sofa, open balcony doors and a view of the bridge over the river", position: "50% 60%" },
      { image: "french-window-salon", position: "50% 68%", alt: "White salon with French windows, a curved sofa and a bright abstract painting" },
      { image: "white-kitchen", alt: "Compact white kitchen with wooden floors and a window at the end" },
    ],
    summary: "The whole top floor of a Pombaline building, with two balconies and a clear line of sight to the 25 de Abril bridge.",
    story: [
      "The lift stops at your own landing. From there an arch leads to a double living room where the doors open on both sides, so the flat stays cool without machines for most of the year.",
      "The three bedrooms look onto an inner patio. One has been used as a study and still has its bookcase, built by a carpenter two streets away.",
    ],
    features: ["Lift to a private landing", "Two river-view balconies", "Cross ventilation", "Seismic reinforcement done in 2021", "Cellar room"],
    facts: [
      { label: "Floor", value: "5th, top floor" },
      { label: "Built", value: "1790s, renovated 2021" },
      { label: "Energy rating", value: "B-" },
      { label: "Outdoor space", value: "2 balconies" },
      { label: "Parking", value: "1 space nearby" },
    ],
    street: "Chiado is Lisbon at its most walkable: theatres, bookshops and the Baixa-Chiado metro are all within five minutes.",
  },
  {
    slug: "clifftop-villa-guincho",
    title: "Clifftop villa with an infinity pool",
    location: "Cascais",
    area: "Guincho",
    type: "Villa",
    price: 2850000,
    beds: 4,
    baths: 4,
    size: 324,
    advisor: "rui-monteiro",
    photos: [
      { image: "cascais-pool-sunset", alt: "Infinity pool on a stone terrace beside an olive tree at sunset over the sea", position: "50% 70%" },
      { image: "art-lounge", alt: "Lounge with cream chairs, a large abstract print and wooden bookshelves" },
      { image: "pool-parasol", position: "50% 72%", alt: "Pool terrace with a parasol and loungers facing low hills" },
    ],
    summary: "A single-storey villa that hides from the road and opens completely to the west.",
    story: [
      "From the street you see a stone wall and an olive tree. Walk through and the whole terrace tips toward the sea, with the pool edge lined up to the horizon.",
      "Guincho is windy, and the house knows it: the kitchen courtyard is sheltered on all four sides and gets used far more than the brochure terrace.",
    ],
    features: ["Infinity pool", "Sheltered kitchen courtyard", "Underfloor heating", "Four en-suite bedrooms", "Borehole for the garden"],
    facts: [
      { label: "Plot", value: "2,200 m²" },
      { label: "Built", value: "2014" },
      { label: "Energy rating", value: "A-" },
      { label: "Outdoor space", value: "Terrace, courtyard, pool" },
      { label: "Parking", value: "Carport for 2" },
    ],
    street: "The Guincho road runs along the coast into Cascais, with a cycle path the whole way. The surf beach is five minutes by bike.",
  },
  {
    slug: "seafront-apartment-monte-estoril",
    title: "Seafront apartment with an arched terrace",
    location: "Cascais",
    area: "Monte Estoril",
    type: "Apartment",
    price: 1250000,
    beds: 2,
    baths: 2,
    size: 128,
    advisor: "rui-monteiro",
    photos: [
      { image: "seafront-apartments", alt: "White apartment building above a sandy beach with tall palms" },
      { image: "arched-terrace", alt: "Arched terrace with a wooden lounger looking out to sea" },
      { image: "green-sofa-room", alt: "Sitting room with a sage green sofa and full-height curtains" },
    ],
    summary: "Two bedrooms and a deep arched terrace on the promenade between Cascais and Estoril.",
    story: [
      "The terrace is the best room here: three metres deep, shaded until noon and wide enough for a table for eight. It frames the bay through one clean arch.",
      "Inside, the layout was changed in 2022 so that both bedrooms face the garden side and stay quiet in August.",
    ],
    features: ["24 m² covered terrace", "Direct promenade access", "Lift", "Caretaker in the building", "Bike room"],
    facts: [
      { label: "Floor", value: "3rd of 5" },
      { label: "Built", value: "1974, renovated 2022" },
      { label: "Energy rating", value: "B" },
      { label: "Outdoor space", value: "24 m² terrace" },
      { label: "Parking", value: "1 garage space" },
    ],
    street: "Monte Estoril station is four minutes away on foot, on the coastal line that runs straight to Cais do Sodré.",
  },
  {
    slug: "garden-courtyard-townhouse-principe-real",
    title: "Townhouse around a white courtyard",
    location: "Lisbon",
    area: "Príncipe Real",
    type: "Townhouse",
    price: 2950000,
    beds: 5,
    baths: 4,
    size: 342,
    advisor: "ines-carvalho",
    photos: [
      { image: "white-courtyard", alt: "White courtyard with arches, a stone fountain and bougainvillea in flower" },
      { image: "stair-hall", alt: "Double-height hall with a pale staircase in morning light" },
      { image: "garden-sitting-room", alt: "Quiet sitting room with white armchairs and framed paintings" },
    ],
    summary: "A walled house with a fountain courtyard, two minutes from the Príncipe Real garden and invisible from the street.",
    story: [
      "Behind an ordinary green door is a courtyard with five arches and a fountain that still runs on its own cistern. The living rooms wrap around it at ground level.",
      "The upper floors were rebuilt behind the old façade, so there is a proper stair, insulation and a lift shaft ready for a cabin.",
    ],
    features: ["Private 90 m² courtyard", "Working fountain and cistern", "Lift shaft in place", "Separate one-bedroom annexe", "Roof terrace"],
    facts: [
      { label: "Plot", value: "260 m²" },
      { label: "Built", value: "1860s, rebuilt 2018" },
      { label: "Energy rating", value: "B" },
      { label: "Outdoor space", value: "Courtyard, roof terrace" },
      { label: "Parking", value: "Garage for 1" },
    ],
    street: "Príncipe Real sits on the hill above the centre. The garden, the Saturday organic market and the botanical garden are all on your doorstep.",
  },
  {
    slug: "sunlit-apartment-estrela",
    title: "Sunlit apartment beside the Estrela garden",
    location: "Lisbon",
    area: "Estrela",
    type: "Apartment",
    price: 895000,
    beds: 2,
    baths: 2,
    size: 118,
    advisor: "ines-carvalho",
    photos: [
      { image: "linen-living-room", alt: "Pale living room with a rounded linen chair, long sofa and a tall window" },
      { image: "pink-armchair-room", alt: "White study corner with a pink armchair and window light" },
      { image: "oak-kitchen", alt: "Sunny kitchen with oak shelves, white cabinets and potted plants" },
    ],
    summary: "Two bedrooms on the first floor of a 1930s building, with morning sun in the kitchen and evening sun in the salon.",
    story: [
      "This is a flat for people who want to live in Lisbon rather than look at it. The rooms are square, the ceilings are 3.2 metres high and the nearest playground is across the road.",
      "The owners added a second bathroom and new windows in 2020. The parquet is original and only needs a polish.",
    ],
    features: ["3.2 m ceilings", "Double glazing throughout", "Original parquet", "Pantry", "Low monthly condominium fee"],
    facts: [
      { label: "Floor", value: "1st of 4" },
      { label: "Built", value: "1936, updated 2020" },
      { label: "Energy rating", value: "C" },
      { label: "Outdoor space", value: "Kitchen balcony" },
      { label: "Parking", value: "Resident permit" },
    ],
    street: "Estrela has the basilica, the park and the old 28 tram, plus several bilingual schools within a short drive.",
  },
  {
    slug: "white-villa-birre",
    title: "White family villa with a corner pool",
    location: "Cascais",
    area: "Birre",
    type: "Villa",
    price: 2450000,
    beds: 5,
    baths: 4,
    size: 380,
    advisor: "rui-monteiro",
    photos: [
      { image: "white-villa", alt: "Three-storey white villa with timber panels, glass balconies and a pool" },
      { image: "lit-bathroom", alt: "Pale stone bathroom with wall lamps on both sides of the mirror" },
      { image: "pool-edge", alt: "Edge of a turquoise pool with warm stone paving" },
    ],
    summary: "Five bedrooms on a quiet residential street, ten minutes by car from three international schools.",
    story: [
      "Birre is where Cascais families move when the second child arrives. This villa was built for one of them: a cloakroom by the door, a laundry chute, and a playroom that can close.",
      "The top floor is a separate suite with its own terrace, which has worked as an office, a teenager's kingdom and a room for grandparents.",
    ],
    features: ["Salt-water pool", "Top-floor suite with terrace", "Playroom", "Electric car charger", "Air conditioning in every room"],
    facts: [
      { label: "Plot", value: "720 m²" },
      { label: "Built", value: "2016" },
      { label: "Energy rating", value: "A" },
      { label: "Outdoor space", value: "Garden, pool, terrace" },
      { label: "Parking", value: "Garage for 2" },
    ],
    street: "Shops, a pharmacy and a padel club are within walking distance. The motorway to Lisbon is five minutes away.",
  },
  {
    slug: "concrete-beach-house-pego",
    title: "Concrete beach house on the dune line",
    location: "Comporta",
    area: "Pego",
    type: "Villa",
    price: 3850000,
    beds: 4,
    baths: 4,
    size: 296,
    advisor: "camila-rocha",
    photos: [
      { image: "concrete-dune-house", alt: "Low concrete and timber house on a sandy slope with dune plants" },
      { image: "olive-courtyard", alt: "Stone courtyard with an olive tree standing in a shallow pool" },
      { image: "sunken-bath", position: "50% 70%", alt: "Sunken round bath beside a glass wall with a sea view" },
    ],
    summary: "Board-marked concrete, cedar and one old olive tree, set just behind the first dune at Pego.",
    story: [
      "The house is a long bar split by a courtyard. On one side you cook and eat; on the other are four bedrooms in a row, each with its own door to the sand.",
      "Concrete keeps it cool in July and holds the heat of the stove in January. The present owners stayed through two winters, which is rare here and says a lot.",
    ],
    features: ["Courtyard with a reflecting pool", "Four bedrooms with garden doors", "Boardwalk to the beach", "Off-season caretaker", "Rainwater tank"],
    facts: [
      { label: "Plot", value: "3,000 m²" },
      { label: "Built", value: "2020" },
      { label: "Energy rating", value: "A" },
      { label: "Outdoor space", value: "Courtyard and dune garden" },
      { label: "Parking", value: "3 cars, shaded" },
    ],
    street: "Pego is the quietest of the Comporta beaches, with one restaurant and a wide car park behind the pines.",
  },
  {
    slug: "blue-tile-cottage-comporta",
    title: "Blue-tiled village cottage",
    location: "Comporta",
    area: "Comporta village",
    type: "House",
    price: 640000,
    beds: 2,
    baths: 1,
    size: 92,
    advisor: "camila-rocha",
    photos: [
      { image: "blue-tile-cottage", alt: "Small white cottage with a tiled roof, blue door and blue patterned tiles" },
      { image: "beamed-kitchen", alt: "White kitchen with painted roof beams and terracotta floor" },
      { image: "bougainvillea-wall", alt: "Whitewashed garden wall covered in pink bougainvillea" },
    ],
    summary: "A two-bedroom cottage on the village street, with its tiled skirting intact and a walled patio behind.",
    story: [
      "Small, honest and hard to find. The front keeps its blue tile band and stone door frame; the back opens to a patio with room for a table and a plunge pool, subject to a licence.",
      "It works as a first foothold in Comporta. The current owner lets it by the week in summer and comes down for the storks in spring.",
    ],
    features: ["Original tile skirting", "Walled 60 m² patio", "New roof in 2021", "Wood burner", "Two minutes from the bakery"],
    facts: [
      { label: "Plot", value: "170 m²" },
      { label: "Built", value: "1950s, roof 2021" },
      { label: "Energy rating", value: "D" },
      { label: "Outdoor space", value: "Walled patio" },
      { label: "Parking", value: "On the street" },
    ],
    street: "The village centre is flat and small, with cafés, a rice museum and storks nesting on the chimneys.",
  },
  {
    slug: "quinta-with-lemon-pool-sintra",
    title: "Quinta with olive groves and a stone pool",
    location: "Sintra",
    area: "São Pedro de Penaferrim",
    type: "Villa",
    price: 1980000,
    beds: 5,
    baths: 4,
    size: 410,
    advisor: "ines-carvalho",
    photos: [
      { image: "lemon-pool-quinta", alt: "Stone pool with floating lemons beside a farmhouse, cypress and olive trees" },
      { image: "stone-terrace", alt: "Narrow stone terrace set for lunch beside an old house" },
      { image: "garden-dining-room", alt: "Dining room with a wall of paned windows and a black table" },
    ],
    summary: "A stone farmhouse on the sunny side of the Sintra hills, with a hectare of olives and lemons.",
    story: [
      "Sintra is known for mist, and buyers often ask about it. This quinta sits below the cloud line on the south slope, which is why the lemons are here at all.",
      "The house has grown over 200 years without a master plan. Expect thick walls, three staircases and a dining room that used to be a greenhouse.",
    ],
    features: ["One hectare of olives and citrus", "Spring-fed stone pool", "Former greenhouse dining room", "Guest cottage", "Olive press in the barn"],
    facts: [
      { label: "Plot", value: "10,400 m²" },
      { label: "Built", value: "1820s, renovated 2017" },
      { label: "Energy rating", value: "C" },
      { label: "Outdoor space", value: "Groves, pool, terraces" },
      { label: "Parking", value: "4 cars" },
    ],
    street: "São Pedro has a Sunday antiques market twice a month and a direct road to Lisbon that avoids the palace traffic.",
  },
  {
    slug: "terracotta-cottage-colares",
    title: "Terracotta cottage among the vines",
    location: "Sintra",
    area: "Colares",
    type: "House",
    price: 720000,
    beds: 3,
    baths: 2,
    size: 146,
    advisor: "ines-carvalho",
    photos: [
      { image: "terracotta-cottage", alt: "Terracotta cottage with white window frames, a grey door and a chimney" },
      { image: "plaster-sitting-room", position: "50% 72%", alt: "Sitting corner with a rose armchair and footstool against raw plaster" },
      { image: "plaster-stairs", alt: "Curved plaster staircase with a narrow arched window" },
    ],
    summary: "Three bedrooms in wine country, seven minutes from the beach at Praia das Maçãs.",
    story: [
      "Colares grows its vines in sand, a few steps from the sea. The cottage stands between two of these plots, so the view is protected by agriculture rather than by luck.",
      "The walls are lime plaster over stone and breathe well. A new septic system and rewiring were finished in 2022.",
    ],
    features: ["Lime plaster interiors", "Rewired in 2022", "South-facing kitchen garden", "Attic ready to convert", "Vineyard on two sides"],
    facts: [
      { label: "Plot", value: "890 m²" },
      { label: "Built", value: "1920s, updated 2022" },
      { label: "Energy rating", value: "C" },
      { label: "Outdoor space", value: "Garden and patio" },
      { label: "Parking", value: "2 cars" },
    ],
    street: "The old beach tram runs from Sintra through Colares to the sea in the warmer months. Year round, you will want a car.",
  },
  {
    slug: "olive-estate-sintra",
    title: "Walled estate with an olive avenue",
    location: "Sintra",
    area: "Várzea de Sintra",
    type: "Villa",
    price: 4600000,
    beds: 7,
    baths: 7,
    size: 780,
    tag: "Private viewing",
    advisor: "ines-carvalho",
    photos: [
      { image: "olive-estate", alt: "White estate house with an arched entrance, tiled roof and olive trees" },
      { image: "white-village-house", alt: "White estate annexe with an orange door under large trees" },
      { image: "garden-bedroom", alt: "Calm bedroom with layered linen, wall lamps and a view of trees" },
    ],
    summary: "Seven suites, a chapel and an avenue of olives behind a single gate.",
    story: [
      "The estate was a summer house for one Lisbon family until 2009. They kept the chapel and the kitchen range, and rebuilt almost everything else around a central court.",
      "Two cottages by the gate house staff or guests. The land is flat, which is unusual in Sintra, and the olives are harvested every November.",
    ],
    features: ["Private chapel", "Two gate cottages", "Avenue of 62 olive trees", "Tennis court", "Wine cellar for 1,200 bottles"],
    facts: [
      { label: "Plot", value: "2.3 hectares" },
      { label: "Built", value: "1890s, rebuilt 2012" },
      { label: "Energy rating", value: "B" },
      { label: "Outdoor space", value: "Grounds, pool, tennis" },
      { label: "Parking", value: "8 cars" },
    ],
    street: "Várzea is the flat, green valley north of the old town. Sintra station is eight minutes by car.",
  },
];

export const findHome = (slug?: string) => homes.find((home) => home.slug === slug);
export const homesIn = (location: Location) => homes.filter((home) => home.location === location);
export const formatPrice = (value: number) => `€${Math.round(value).toLocaleString("en-US")}`;

export const budgets = [
  { value: "any", label: "Any budget", min: 0, max: Infinity },
  { value: "under-1m", label: "Under €1m", min: 0, max: 1000000 },
  { value: "1m-3m", label: "€1m to €3m", min: 1000000, max: 3000000 },
  { value: "over-3m", label: "Over €3m", min: 3000000, max: Infinity },
];

export const sorts = [
  { value: "newest", label: "Newest first" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
  { value: "size-desc", label: "Largest first" },
];

export type HomeFilters = { location: string; type: string; budget: string; beds: string; sort: string };
export const defaultFilters: HomeFilters = { location: "any", type: "any", budget: "any", beds: "any", sort: "newest" };

export function filterHomes(filters: HomeFilters) {
  const budget = budgets.find((option) => option.value === filters.budget) ?? budgets[0];
  const minBeds = Number(filters.beds) || 0;
  const matches = homes.filter(
    (home) =>
      (filters.location === "any" || home.location === filters.location) &&
      (filters.type === "any" || home.type === filters.type) &&
      home.price >= budget.min &&
      home.price <= budget.max &&
      home.beds >= minBeds,
  );
  if (filters.sort === "price-asc") matches.sort((a, b) => a.price - b.price);
  if (filters.sort === "price-desc") matches.sort((a, b) => b.price - a.price);
  if (filters.sort === "size-desc") matches.sort((a, b) => b.size - a.size);
  return matches;
}
