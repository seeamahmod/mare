import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { legalPages } from "./data/legal";
import { AboutPage } from "./pages/About";
import { AdvisorDetail } from "./pages/AdvisorDetail";
import { AdvisorsPage } from "./pages/Advisors";
import { ArticleDetail } from "./pages/ArticleDetail";
import { BookViewingPage } from "./pages/BookViewing";
import { BuyPage } from "./pages/Buy";
import { BuyingGuidePage } from "./pages/BuyingGuide";
import { CareersPage } from "./pages/Careers";
import { ContactPage } from "./pages/Contact";
import { Home } from "./pages/Home";
import { HomeDetail } from "./pages/HomeDetail";
import { JournalPage } from "./pages/Journal";
import { LegalPage } from "./pages/Legal";
import { NeighbourhoodDetail } from "./pages/NeighbourhoodDetail";
import { NeighbourhoodsPage } from "./pages/Neighbourhoods";
import { NewDevelopmentsPage } from "./pages/NewDevelopments";
import { NotFound } from "./pages/NotFound";
import { SellPage } from "./pages/Sell";

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="buy" element={<BuyPage />} />
        <Route path="buy/:slug" element={<HomeDetail />} />
        <Route path="neighbourhoods" element={<NeighbourhoodsPage />} />
        <Route path="neighbourhoods/:slug" element={<NeighbourhoodDetail />} />
        <Route path="new-developments" element={<NewDevelopmentsPage />} />
        <Route path="sell" element={<SellPage />} />
        <Route path="buying-guide" element={<BuyingGuidePage />} />
        <Route path="advisors" element={<AdvisorsPage />} />
        <Route path="advisors/:slug" element={<AdvisorDetail />} />
        <Route path="journal" element={<JournalPage />} />
        <Route path="journal/:slug" element={<ArticleDetail />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="careers" element={<CareersPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="book-a-viewing" element={<BookViewingPage />} />
        {legalPages.map((page) => (
          <Route key={page.path} path={page.path} element={<LegalPage page={page} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
