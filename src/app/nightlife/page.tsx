import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NightlifeHero from "@/components/nightlife/NightlifeHero";
import NightlifeIntro from "@/components/nightlife/NightlifeIntro";
import NightlifeGuides from "@/components/nightlife/NightlifeGuides";
import NightlifeBarsChevron from "@/components/nightlife/NightlifeBarsChevron";
import NightlifeListingGrid from "@/components/nightlife/NightlifeListingGrid";
import NightlifeMoreToExplore from "@/components/nightlife/NightlifeMoreToExplore";

export const metadata: Metadata = {
  title: "Nightlife — Karibu",
  description:
    "Discover Kenya nightlife — clubs, speakeasies, comedy, and late night food & drink.",
};

export default function NightlifePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <NightlifeHero />
        <NightlifeIntro />
        <NightlifeGuides />
        <NightlifeBarsChevron />
        <NightlifeListingGrid />
        <NightlifeMoreToExplore />
      </main>
      <Footer />
    </>
  );
}
