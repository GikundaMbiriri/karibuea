import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ExploreHero from "@/components/explore/ExploreHero";
import ExploreIntro from "@/components/explore/ExploreIntro";
import ExploreDestinations from "@/components/explore/ExploreDestinations";
import ExploreDestinationsChevron from "@/components/explore/ExploreDestinationsChevron";
import ExploreCauseSheCan from "@/components/explore/ExploreCauseSheCan";
import ExploreFamilyExperiences from "@/components/explore/ExploreFamilyExperiences";
import ExploreAdultFreedom from "@/components/explore/ExploreAdultFreedom";
import ExploreBudgetFriendly from "@/components/explore/ExploreBudgetFriendly";
import ExploreLuxuryExperiences from "@/components/explore/ExploreLuxuryExperiences";
import ExploreAccessibleSustainable from "@/components/explore/ExploreAccessibleSustainable";
import ExploreTightTimeline from "@/components/explore/ExploreTightTimeline";
import ExploreHistoryExperiences from "@/components/explore/ExploreHistoryExperiences";
import ExploreFilmAndGuide from "@/components/explore/ExploreFilmAndGuide";
import ExploreMoreToExplore from "@/components/explore/ExploreMoreToExplore";

export const metadata: Metadata = {
  title: "Explore — Karibu",
  description:
    "Explore Kenya with Karibu — destinations, experiences, history, sustainability, and more.",
};

export default function ExplorePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <ExploreHero />
        <ExploreIntro />
        <ExploreDestinations />
        <ExploreDestinationsChevron />
        <ExploreCauseSheCan />
        <ExploreFamilyExperiences />
        <ExploreAdultFreedom />
        <ExploreBudgetFriendly />
        <ExploreLuxuryExperiences />
        <ExploreAccessibleSustainable />
        <ExploreTightTimeline />
        <ExploreHistoryExperiences />
        <ExploreFilmAndGuide />
        <ExploreMoreToExplore />
      </main>
      <Footer />
    </>
  );
}
