import { Advisors } from "../sections/Advisors";
import { BuyingProcess } from "../sections/BuyingProcess";
import { FeaturedHomes } from "../sections/FeaturedHomes";
import { Hero } from "../sections/Hero";
import { Journal } from "../sections/Journal";
import { Neighbourhoods } from "../sections/Neighbourhoods";
import { Numbers } from "../sections/Numbers";
import { Testimonial } from "../sections/Testimonial";
import { Valuation } from "../sections/Valuation";

export const Home = () => (
  <>
    <Hero />
    <FeaturedHomes />
    <Neighbourhoods />
    <BuyingProcess />
    <Numbers />
    <Advisors />
    <Testimonial />
    <Journal />
    <Valuation />
  </>
);
