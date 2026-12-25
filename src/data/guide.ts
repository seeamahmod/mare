export const taxSources = [
  { label: "IMT Code, article 17 (Portal das Finanças)", href: "https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/CIMT/Pages/cimt17.aspx" },
  { label: "Buying and selling property in Portugal (gov.pt)", href: "https://www.gov.pt/guias/compra-e-venda-de-imoveis-em-portugal-cidadaos-europeus" },
  { label: "Appointing a tax representative (gov.pt)", href: "https://www.gov.pt/servicos/nomear-representante-fiscal" },
];

export type GuideChapter = { id: string; term: string; meaning: string; when: string; paragraphs: string[]; checklist: string[] };

export const chapters: GuideChapter[] = [
  {
    id: "nif",
    term: "NIF",
    meaning: "Your Portuguese tax number",
    when: "Week 1",
    paragraphs: [
      "Every buyer needs a número de identificação fiscal. It goes on the promissory contract, the tax forms and the deed, so nothing moves without it. The tax office issues it, and a lawyer can apply for you with a power of attorney.",
      "You do not need a tax representative just to receive the number. Once you have a tax relationship with Portugal, such as owning a home, residents outside the EU, Norway, Iceland and Liechtenstein must either name a representative or sign up for electronic notifications.",
    ],
    checklist: ["Passport or identity card", "Proof of your address abroad", "Power of attorney, if someone applies for you"],
  },
  {
    id: "cpcv",
    term: "CPCV",
    meaning: "The promissory contract",
    when: "Week 5",
    paragraphs: [
      "The contrato-promessa de compra e venda fixes the price, the deposit and the last date for the deed. The law does not oblige you to sign one, but almost everyone does, because it holds the home while the paperwork is finished.",
      "The deposit, called sinal, has teeth. As a general rule under the Civil Code, a buyer who breaks the contract loses it, and a seller who does so pays it back twice. Courts look at the exact wording, so your lawyer should write or read every clause.",
    ],
    checklist: ["Land registry certificate and tax record of the home", "Use licence and energy certificate", "Written list of what stays in the house", "A clause for what happens if the bank says no"],
  },
  {
    id: "imt",
    term: "IMT",
    meaning: "Property transfer tax, plus stamp duty",
    when: "Before the deed",
    paragraphs: [
      "IMT is paid before you sign, on the higher of the price and the tax value of the home. For residents it rises in steps. Since May 2026, a buyer who is not tax resident in Portugal pays a flat 7.5% on a home, with no reductions.",
      "There are exceptions. If you become tax resident within two years, or let the home long term under the conditions in the law, the flat rate may not apply. Ask your lawyer how to claim the exception and by when. Stamp duty of 0.8% is added for every buyer, and a mortgage carries its own stamp duty of 0.6%.",
    ],
    checklist: ["Decide with your lawyer if you count as resident", "Pay IMT and stamp duty, keep both receipts", "Ask about the exception and its deadline if you plan to move"],
  },
  {
    id: "escritura",
    term: "Escritura",
    meaning: "The deed of sale",
    when: "Weeks 8 to 10",
    paragraphs: [
      "The deed makes you the owner. It can be signed at a notary, at a Casa Pronta counter or as an authenticated document with a lawyer. If your Portuguese is not strong, ask for an interpreter or a bilingual text beforehand.",
      "The balance is paid at the table and the keys come across it. The purchase must then be entered in the land registry, which is what protects you against everyone else. Your lawyer normally does it the same day.",
    ],
    checklist: ["Tax receipts for IMT and stamp duty", "Identity documents and NIF for each buyer", "Bank cheque or confirmed transfer", "Registration request, filed the same day"],
  },
];

export const guideFaqs = [
  { question: "Can a foreigner buy a home in Portugal?", answer: "Yes. There is no nationality rule for buying a home. You need a Portuguese tax number, and the source of your money has to be documented for the bank and the notary." },
  { question: "How long does a purchase take?", answer: "Plan for eight to ten weeks from a tax number to the deed. A mortgage, an unregistered extension or a missing licence can add more." },
  { question: "Do I have to be in Portugal to sign?", answer: "No. A lawyer can sign for you with a power of attorney. Many buyers still fly in for the deed, because it is a good day to be there." },
  { question: "How much deposit will I pay?", answer: "Around 10% of the price is common when the promissory contract is signed. The amount is negotiated, not fixed by law." },
  { question: "Which costs does the estimator leave out?", answer: "Notary, registration, lawyer, bank, translation and survey fees. They vary from case to case, so ask for written quotes before you sign the CPCV." },
];
