import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PlanHero from "@/components/plan/PlanHero";
import PlanIntro from "@/components/plan/PlanIntro";
import PlanEssentials from "@/components/plan/PlanEssentials";
import PlanMaraDawa from "@/components/plan/PlanMaraDawa";
import PlanMoreToExplore from "@/components/plan/PlanMoreToExplore";
import PlanFirstTimeGuides from "@/components/plan/PlanFirstTimeGuides";
import PlanFaq from "@/components/plan/PlanFaq";
import PlanHotels from "@/components/plan/PlanHotels";
import PlanMoreLocalCulture from "@/components/plan/PlanMoreLocalCulture";

export const metadata: Metadata = {
  title: "Plan — Karibu",
  description:
    "Plan your trip to Kenya — where to stay, hotel offers, transportation, weather, itineraries, and visitor services.",
};

export default function PlanPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PlanHero />
        <PlanIntro />
        <PlanEssentials />
        <PlanMaraDawa />
        <PlanMoreToExplore />
        <PlanFirstTimeGuides />
        <PlanHotels />
        <PlanFaq />
        <PlanMoreLocalCulture />
      </main>
      <Footer />
    </>
  );
}
