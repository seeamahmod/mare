import { cascaisOrComporta, nonResidentTax, promissoryContract, videoViewing } from "./buying";
import { lisbonPrices } from "./lisbon-prices";
import { renovation } from "./renovation";

export type { Article, Block } from "./types";

export const articles = [lisbonPrices, renovation, nonResidentTax, promissoryContract, videoViewing, cascaisOrComporta];
export const findArticle = (slug?: string) => articles.find((article) => article.slug === slug);
