import type { Photo } from "./homes";

export type Development = {
  id: string;
  name: string;
  place: string;
  placeSlug: string;
  status: string;
  from: string;
  handover: string;
  photo: Photo;
  text: string;
  advisor: string;
  units: { type: string; size: string; price: string; left: string }[];
};

export const developments: Development[] = [
  {
    id: "pateo-do-pinhal",
    name: "Pátio do Pinhal",
    place: "Birre, Cascais",
    placeSlug: "cascais",
    status: "Under construction",
    from: "€1.95m",
    handover: "Autumn 2027",
    photo: { image: "concrete-villa", alt: "Flat-roofed concrete villa with a long balcony, stone base and lawn" },
    text: "Six villas on one private lane, each turned so that no window faces a neighbour. The first two are finished and can be visited; the other four can still be changed inside.",
    advisor: "filipa-xavier",
    units: [
      { type: "4-bedroom villa", size: "290 m²", price: "€1.95m", left: "2 of 4" },
      { type: "5-bedroom villa", size: "355 m²", price: "€2.4m", left: "1 of 2" },
    ],
  },
  {
    id: "edificio-rosa",
    name: "Edifício Rosa",
    place: "Estrela, Lisbon",
    placeSlug: "lisbon",
    status: "Renovation started",
    from: "€540,000",
    handover: "Spring 2027",
    photo: { image: "pink-balconies", alt: "Mid-century apartment block with long pink balconies and trees in pots" },
    text: "A 1960s block kept, not replaced. The balconies stay pink. Behind them come new windows, a new lift, insulated walls and a bike store where the coal cellar was.",
    advisor: "filipa-xavier",
    units: [
      { type: "1-bedroom apartment", size: "62 m²", price: "€540,000", left: "3 of 8" },
      { type: "2-bedroom apartment", size: "94 m²", price: "€790,000", left: "5 of 9" },
      { type: "3-bedroom apartment", size: "131 m²", price: "€1.12m", left: "1 of 3" },
    ],
  },
  {
    id: "casas-do-arrozal",
    name: "Casas do Arrozal",
    place: "Carvalhal, Comporta",
    placeSlug: "comporta",
    status: "Plans approved",
    from: "€880,000",
    handover: "Summer 2028",
    photo: { image: "white-village-house", alt: "White village house with an orange door and small paned window under trees" },
    text: "Nine single-storey houses beside the rice fields, built with lime render, timber roofs and the proportions of the village. Gardens are shared; terraces are not.",
    advisor: "filipa-xavier",
    units: [
      { type: "2-bedroom house", size: "98 m²", price: "€880,000", left: "5 of 5" },
      { type: "3-bedroom house", size: "134 m²", price: "€1.2m", left: "3 of 4" },
    ],
  },
];

export const offPlanSteps = [
  { title: "Reserve", text: "A reservation takes the home off the list while your lawyer reads the licence, the plans and the promoter's documents." },
  { title: "Sign and pay in stages", text: "The promissory contract sets the stage payments. Each one should follow a finished piece of work, not a date in the diary." },
  { title: "Inspect", text: "Our architect walks the home with you before handover and writes the list of things to fix." },
  { title: "Take the keys", text: "The deed is signed once the building can legally be used. Then the taxes are due and the warranty period begins." },
];
