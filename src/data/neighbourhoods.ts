import type { Location, Photo } from "./homes";

export type Neighbourhood = {
  slug: string;
  name: Location;
  photo: Photo;
  /** Part of a tall photo to show in the wide frame on the home page */
  widePosition?: string;
  intro: string;
  facts: [string, string][];
  lede: string;
  live: { title: string; text: string }[];
  districts: { name: string; text: string }[];
  dayTitle: string;
  day: { time: string; text: string }[];
  honest: string;
  advisor: string;
};

export const neighbourhoods: Neighbourhood[] = [
  {
    slug: "lisbon",
    name: "Lisbon",
    photo: { image: "alfama-street", alt: "Steep cobbled street in Alfama with tiled façades, balconies and the river at the end" },
    intro: "Seven hills, one wide river and districts that change character every few hundred metres. Most of our city buyers walk to work.",
    facts: [["Average price", "€6,400 / m²"], ["To the airport", "20 min by metro"], ["Best for", "City life, culture, walking"]],
    lede: "Buying in Lisbon is mostly a question of hills, lifts and light. The same budget gets you a tall flat with a lift in Estrela or a tiled floor with a river view in Alfama, and rarely both.",
    live: [
      { title: "Getting around", text: "The metro covers the flat parts and the river line. On the hills, people walk, take the tram or give up and call a taxi. Few old buildings have parking, so ask about it on day one." },
      { title: "Schools", text: "International schools teach in English, French and German. Several are west of the centre, which is why families often settle between Estrela and Restelo." },
      { title: "Buildings", text: "Expect 18th and 19th-century stone in the centre. Ask for the date of the roof, the wiring and any seismic work before you ask about the kitchen." },
    ],
    districts: [
      { name: "Alfama", text: "The oldest quarter. Narrow lanes, river views, few lifts and very little traffic." },
      { name: "Chiado", text: "Theatres, bookshops and Pombaline buildings with high ceilings. Flat by Lisbon standards." },
      { name: "Príncipe Real", text: "Garden squares and townhouses on the hill, with good restaurants on every corner." },
      { name: "Estrela", text: "Quiet, residential and green, close to the basilica and the park." },
    ],
    dayTitle: "A Tuesday in Estrela",
    day: [
      { time: "8:10", text: "Coffee at the kiosk in the garden while the school run passes." },
      { time: "13:00", text: "Lunch at a counter where the dish of the day is written on a paper tablecloth." },
      { time: "18:30", text: "The sun drops down the street and every west window turns gold." },
    ],
    honest: "Lisbon is hillier, louder and colder indoors in January than people expect. Visit once in winter before you sign.",
    advisor: "ines-carvalho",
  },
  {
    slug: "cascais",
    name: "Cascais",
    photo: { image: "cascais-bay", alt: "Cascais bay with fishing boats, a small beach, old villas and the marina" },
    intro: "A fishing town turned family favourite, with three beaches, the marina and international schools a short walk from most streets.",
    facts: [["Average price", "€7,200 / m²"], ["To Lisbon centre", "35 min by train"], ["Best for", "Families, sailing, schools"]],
    lede: "Cascais is a real town that happens to have a bay. The market runs on Wednesdays and Saturdays, the boats still go out, and the train to Lisbon leaves from the end of the main street.",
    live: [
      { title: "The train", text: "The coastal line ends in Cascais and follows the water to Cais do Sodré. Sit on the right going in and you will see the river mouth most of the way." },
      { title: "On the water", text: "The marina has berths for visitors and residents, and the sailing club teaches children from primary age. Guincho, to the north, belongs to the surfers and the wind." },
      { title: "For families", text: "Several international schools are within a 20-minute drive. Places fill early, so we suggest calling schools before you shortlist homes." },
    ],
    districts: [
      { name: "Old town", text: "Low houses and short walks to everything, with lively summers." },
      { name: "Quinta da Marinha", text: "Villas in pine woods beside the golf course." },
      { name: "Birre", text: "Residential streets, gardens and most of the school runs." },
      { name: "Monte Estoril", text: "Apartments and old summer houses directly above the promenade." },
    ],
    dayTitle: "A Saturday in the old town",
    day: [
      { time: "9:00", text: "Fish, figs and flowers from the market hall before the crowd arrives." },
      { time: "11:30", text: "Optimists leave the marina in a line, like ducklings." },
      { time: "19:45", text: "A walk to the lighthouse and back while the bay goes quiet." },
    ],
    honest: "August is busy, and the wind at Guincho is not a rumour. Look at homes in both seasons if you can.",
    advisor: "rui-monteiro",
  },
  {
    slug: "comporta",
    name: "Comporta",
    photo: { image: "comporta-boardwalk", alt: "Wooden boardwalk through the dunes to an empty beach at sunset" },
    intro: "Rice fields, umbrella pines and 12 km of empty beach. Buyers come for second homes and stay for the slower rhythm.",
    facts: [["Average price", "€5,900 / m²"], ["To Lisbon centre", "1 h 15 by car"], ["Best for", "Second homes, surf, quiet"]],
    lede: "Comporta is a handful of small villages between rice paddies and the Atlantic. There is not much to do, which is the point, and building rules are strict enough to keep it that way.",
    live: [
      { title: "Getting there", text: "Drive south and around the Sado estuary, or take the ferry from Setúbal to Tróia and arrive along the sandbar. The ferry is slower and nicer." },
      { title: "Land and licences", text: "Much of the area is protected nature. What you can build, extend or fence depends on the plot, so our architect reads the plan before you make an offer." },
      { title: "Through the year", text: "Summer is full, spring is for storks and October is the local favourite. Some restaurants close in winter, and the wood stoves come on." },
    ],
    districts: [
      { name: "Comporta village", text: "Cafés, the rice museum and storks on the chimneys." },
      { name: "Carvalhal", text: "Closest to daily shops, with a flat road to a wide beach." },
      { name: "Pego", text: "The quietest sand and the largest plots." },
      { name: "Brejos", text: "Sandy tracks, pines and low houses hidden from each other." },
    ],
    dayTitle: "A Thursday in October",
    day: [
      { time: "8:30", text: "Bread from the Carvalhal bakery, still warm, on the back of a bike." },
      { time: "14:00", text: "The beach is yours, apart from two fishermen and a dog." },
      { time: "18:50", text: "The rice stubble turns pink and the mosquitoes clock on. Close the screens." },
    ],
    honest: "You need a car, a good torch and patience with builders. Mosquitoes are part of the rice, so budget for proper screens.",
    advisor: "camila-rocha",
  },
  {
    slug: "sintra",
    name: "Sintra",
    photo: { image: "sintra-palace", alt: "Ornate Sintra palace with a round tower, carved balconies and trees behind", position: "50% 30%" },
    widePosition: "50% 4%",
    intro: "Green hills, old quintas and a cooler summer. Sintra gives you land and trees within reach of both the city and the sea.",
    facts: [["Average price", "€3,900 / m²"], ["To Lisbon centre", "40 min by train"], ["Best for", "Land, gardens, privacy"]],
    lede: "Everyone knows the palaces. Fewer people know the valleys behind them, where you can buy an old farm with water, walls and a view of the ocean for the price of a city flat.",
    live: [
      { title: "Climate", text: "The hills catch the Atlantic cloud. One side can be in fog while the other has lunch outside, so the exact slope matters more than the postcode." },
      { title: "Old quintas", text: "Many estates have been divided, extended and forgotten in layers. We check that what stands on the land matches what is registered before you fall in love." },
      { title: "Coming and going", text: "Trains run to Rossio in central Lisbon. The old town is best avoided by car on summer weekends, and residents know the back roads." },
    ],
    districts: [
      { name: "São Pedro", text: "Village life above the old town, with an antiques market." },
      { name: "Colares", text: "Vines in the sand and a short drive to the beaches." },
      { name: "Várzea de Sintra", text: "The flat valley, good for gardens, horses and families." },
      { name: "Azenhas do Mar", text: "White houses stacked on a cliff above a sea pool." },
    ],
    dayTitle: "A Sunday in São Pedro",
    day: [
      { time: "7:50", text: "Mist in the camellias, and nobody on the road except cyclists." },
      { time: "10:15", text: "The antiques market sets out its door knockers and odd chairs." },
      { time: "16:00", text: "Late lunch in Colares, with the sea at the end of the vines." },
    ],
    honest: "Damp is real on the north slope. Ask to see the house after rain, and look inside the wardrobes.",
    advisor: "ines-carvalho",
  },
  {
    slug: "ericeira",
    name: "Ericeira",
    photo: { image: "ericeira-street", position: "50% 62%", alt: "Cobbled street in Ericeira with white houses, blue trim and terracotta roofs" },
    widePosition: "50% 34%",
    intro: "White lanes edged in blue above a working fishing beach. Surfers found it first, and families from Lisbon now stay all year.",
    facts: [["Average price", "€4,600 / m²"], ["To Lisbon centre", "1 h by direct bus"], ["Best for", "Surf, remote work, fresh air"]],
    lede: "Ericeira is a fishing town on a cliff that became Europe's first World Surfing Reserve in 2011. It has grown quickly since, so the question is less whether to live here than how close to the noise.",
    live: [
      { title: "Getting around", text: "There is no train. Direct buses run to Campo Grande in Lisbon, and the motorway starts near Mafra. Inside the town you walk, because in summer the car will not find a space twice." },
      { title: "The waves", text: "The reserve covers a short stretch of coast with seven known breaks, from beginners' sand to reefs best left to experts. Swimmers tend to prefer the shelter of the fishermen's beach." },
      { title: "Salt and wind", text: "Sea air is hard on metal, paint and cheap windows. We look at the fittings before the view, and we ask when the façade was last painted." },
    ],
    districts: [
      { name: "Old town", text: "White and blue lanes, cafés and steps down to the fishing beach." },
      { name: "Praia do Sul", text: "Flats and houses above the sandy beach at the southern end." },
      { name: "Foz do Lizandro", text: "A river mouth, a wide beach and newer homes on the slope." },
      { name: "Ribamar", text: "A quieter village to the north, close to the best-known reefs." },
    ],
    dayTitle: "A Friday in March",
    day: [
      { time: "7:15", text: "Six people on the cliff with coffee, reading the swell and saying very little." },
      { time: "12:40", text: "Grilled fish near the market, and a laptop open on every third table." },
      { time: "18:20", text: "Wet boards lean on white walls, and the sun goes straight into the sea." },
    ],
    honest: "Summer weekends are crowded, and the north wind has a season of its own. Stay a week in March before you decide.",
    advisor: "tomas-faria",
  },
  {
    slug: "oeiras",
    name: "Oeiras",
    photo: { image: "oeiras-promenade", position: "50% 60%", alt: "Seafront path beside white houses with balconies and a rocky shore" },
    intro: "The practical stretch between Lisbon and Cascais, with a long seafront path, village centres and a train to both ends of the line.",
    facts: [["Average price", "€4,900 / m²"], ["To Lisbon centre", "25 min by train"], ["Best for", "Schools, trains, value"]],
    lede: "People pass through Oeiras on the way to somewhere more famous. Those who get off the train find old village centres, a palace with tiled gardens and flats that cost less than the same view ten minutes further on.",
    live: [
      { title: "The line", text: "The Cascais line stops several times in the municipality, at Caxias, Paço de Arcos, Santo Amaro and Oeiras. Ask which trains stop at your station, because not all of them do." },
      { title: "The seafront path", text: "The Passeio Marítimo follows the water for walkers and runners and passes the beach at Santo Amaro. It is the shared front garden of everyone who lives here." },
      { title: "Work and school", text: "Several office parks are inside the municipality, so some people never commute to Lisbon at all. Traffic at half past eight is real. Test the school run before you sign." },
    ],
    districts: [
      { name: "Santo Amaro", text: "The largest beach, family houses and a station of its own." },
      { name: "Paço de Arcos", text: "An old riverside village with restaurants and a small beach." },
      { name: "Oeiras centre", text: "Low streets around the Marquês de Pombal palace and gardens." },
      { name: "Caxias", text: "Hillside streets with river views, one stop closer to Lisbon." },
    ],
    dayTitle: "A Monday on the river line",
    day: [
      { time: "8:05", text: "The train fills up on the river side first. Regulars know which door to stand by." },
      { time: "13:15", text: "A swim at Santo Amaro in the lunch hour, and a wet towel under the desk." },
      { time: "19:00", text: "Prams, runners and grandparents share the seafront path until the lamps come on." },
    ],
    honest: "The coast road and the railway sit close to the sea, and you will hear one of them in some homes. We open the windows and wait for a train.",
    advisor: "helena-prata",
  },
  {
    slug: "sesimbra",
    name: "Sesimbra",
    photo: { image: "sesimbra-cove", position: "50% 62%", alt: "Small sandy cove with clear green water, pale rocks and wooded cliffs" },
    intro: "A south-facing bay under a castle, with a real fishing port and the green hills of Arrábida starting where the town ends.",
    facts: [["Average price", "€3,800 / m²"], ["To Lisbon centre", "45 min by car"], ["Best for", "Calm water, hills, seafood"]],
    lede: "Most of this coast faces west and takes the wind. Sesimbra faces south, with a hill at its back, and the difference is about two jumpers. It is still a fishing town first, and lunch proves it.",
    live: [
      { title: "Getting there", text: "The town is about 40 km south of Lisbon by road, across the bridge. Buses run to the city too. Bridge traffic sets your timetable, so ask yourself how often you need to be there by nine." },
      { title: "The park", text: "The Arrábida natural park begins beside the town. Within it, building, extending and even fencing can need the park's approval as well as the council's. We check the exact plot in writing." },
      { title: "Slopes", text: "Nearly every sea view here stands on a hillside. Look at drains, retaining walls and the road in wet weather, and count the steps from the car to the kitchen." },
    ],
    districts: [
      { name: "Old town", text: "Steep lanes, small flats and the beach at the bottom of every street." },
      { name: "Castelo", text: "Higher ground around the castle, with villas and long views." },
      { name: "Aldeia do Meco", text: "A village among pines, near wide beaches that face west." },
      { name: "Azóia", text: "Farmland and scattered houses on the way to Cabo Espichel." },
    ],
    dayTitle: "A Wednesday by the port",
    day: [
      { time: "7:30", text: "The boats are in, and the gulls have opinions about it." },
      { time: "12:50", text: "Fish on the grill, potatoes in their skins and paper on the table." },
      { time: "17:40", text: "The castle turns orange and the last swimmers come out of the bay." },
    ],
    honest: "In August the road into town is a slow procession, and parking is a sport. Out of season, some streets are very quiet indeed.",
    advisor: "marta-lourenco",
  },
  {
    slug: "melides",
    name: "Melides",
    photo: { image: "melides-dunes", position: "50% 60%", alt: "Long empty beach below grassy dunes with low waves and white clouds" },
    intro: "A small village between cork hills and a lagoon, south of Comporta. Buyers come for land, dark skies and a long empty beach.",
    facts: [["Average price", "€4,800 / m²"], ["To Lisbon centre", "1 h 30 by car"], ["Best for", "Land, privacy, architecture"]],
    lede: "Melides is what people hope Comporta will be before they see it in August. There is one village, a lagoon behind the beach and a great deal of land with nobody on it, for now.",
    live: [
      { title: "Village and beach", text: "The village sits inland and the beach is a short drive away, on a strip of sand between the lagoon and the sea. Nobody lives with their feet in the water here, and that keeps it calm." },
      { title: "Water and tracks", text: "Many homes depend on a borehole and a dirt road. Ask for the licence of the first and the ownership of the second. Both are normal here, and both can be missing." },
      { title: "Shops and doctors", text: "The village covers the basics. For a hospital, a school choice or a new boiler part you will drive to Santiago do Cacém, Grândola or Sines." },
    ],
    districts: [
      { name: "Melides village", text: "Low white houses, a market and the only real street life." },
      { name: "The lagoon", text: "Pines, meadows and rice behind the beach, with strict building limits." },
      { name: "The hills", text: "Cork oak, large plots and dirt roads with wide views." },
      { name: "Toward Carvalhal", text: "Flatter, sandier land and an easier trip to Comporta." },
    ],
    dayTitle: "A Sunday in May",
    day: [
      { time: "6:55", text: "Mist on the lagoon, and herons standing about like unpaid extras." },
      { time: "11:20", text: "Oranges and bread from the village, and a long talk about the road." },
      { time: "21:30", text: "No street lamps, no traffic. The stars do the lighting." },
    ],
    honest: "You will drive for almost everything, and good builders are booked far ahead. Summer heat in the hills needs shade and thick walls.",
    advisor: "duarte-sequeira",
  },
];

export const findNeighbourhood = (slug?: string) => neighbourhoods.find((place) => place.slug === slug);
export const priceNote = "Average prices are illustrative figures for this concept site, not market data.";
