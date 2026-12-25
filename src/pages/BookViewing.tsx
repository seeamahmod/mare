import { useSearchParams } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import { ViewingPlanner } from "../components/ViewingPlanner";
import { findHome, homes } from "../data/homes";
import { useHydrated } from "../lib/hooks";

export function BookViewingPage() {
  const [params] = useSearchParams();
  const hydrated = useHydrated();
  const home = findHome(params.get("home") ?? "") ?? homes[0];

  return (
    <>
      <PageHead title="Book a viewing, in person or by video" current="Book a viewing" intro="Choose a home, a day and a way to see it. We show homes from Monday to Saturday, between 9:00 and 19:00." />
      <div className="wrap section-b">
        {hydrated ? (
          <ViewingPlanner key={`${home.slug}${params.get("mode")}`} initialHome={home.slug} initialMode={params.get("mode") === "video" ? "video" : "person"} />
        ) : (
          <div className="flex min-h-[600px] flex-col gap-4 border-t-2 border-wine pt-10">
            <p className="title-lg">Loading the calendar</p>
            <p className="max-w-[560px] text-body text-muted">The planner needs JavaScript to know which days are free. In an agency that really existed, you could also call the office on Rua das Flores, and somebody would write your name in the book by hand.</p>
          </div>
        )}
      </div>
    </>
  );
}
