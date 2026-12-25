import type { Location, Photo } from "./homes";

export type Neighbourhood = {
  slug: string;
  name: Location;
  photo: Photo;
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
];

export const findNeighbourhood = (slug?: string) => neighbourhoods.find((place) => place.slug === slug);
export const priceNote = "Average prices are illustrative figures for this concept site, not market data.";
