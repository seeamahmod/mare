export type LegalSection = { heading: string; paragraphs: string[] };
export type LegalPageData = { path: string; title: string; intro: string; sections: LegalSection[] };

export const legalPages: LegalPageData[] = [
  {
    path: "/privacy",
    title: "Privacy",
    intro: "Short version: this is a concept website. It has no accounts, no analytics and no server that receives what you type.",
    sections: [
      { heading: "What this site is", paragraphs: ["Maré is a design concept, not a trading company. The homes, advisors, prices, reviews and licence numbers were invented for the design and do not refer to real people or listings."] },
      { heading: "Forms", paragraphs: ["The valuation, viewing, contact, newsletter and job forms check your entries in your own browser. When you press the button, nothing is sent, stored or emailed. Reload the page and your answers are gone."] },
      { heading: "Cookies and tracking", paragraphs: ["We set no cookies. There are no advertising pixels, no third-party scripts and no embedded maps or videos. Fonts and images are served from the same address as the site."] },
      { heading: "What is kept in the address bar", paragraphs: ["Search filters on the Buy page are written into the page address so you can bookmark or share a search. They contain only the filter choices, never personal details."] },
      { heading: "Hosting", paragraphs: ["Like any website, the hosting provider may keep short technical logs, such as the address of a request and the time it was made, to keep the service running and secure."] },
      { heading: "Links to other sites", paragraphs: ["The buying guide links to Portuguese government pages, and the footer links to the front pages of three social networks. Those sites have their own privacy rules."] },
    ],
  },
  {
    path: "/terms",
    title: "Terms of use",
    intro: "You are welcome to look around, try the forms and read the guides. Please do not try to buy a house here.",
    sections: [
      { heading: "A concept, not an agency", paragraphs: ["This website was designed and developed by Seeam as a portfolio concept. Maré is not a licensed estate agency, and nothing on the site is an offer to sell, let or value property."] },
      { heading: "Listings and prices", paragraphs: ["Homes, developments, availability and average prices are illustrative. Photographs show places and rooms that match the design and are not pictures of homes for sale."] },
      { heading: "Guides and the cost estimator", paragraphs: ["Tax and legal pages are general information checked against public sources in December 2026. Rules change, often in January. Speak to a Portuguese lawyer or the tax office before you act on any figure."] },
      { heading: "Appointments", paragraphs: ["Choosing a date and time on the viewing page does not create an appointment. No one will call, and no one will be waiting at the door."] },
      { heading: "Code and images", paragraphs: ["The source code is published under the MIT licence. Photographs belong to their creators and keep their own licences."] },
    ],
  },
];
