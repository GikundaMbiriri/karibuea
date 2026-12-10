import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThingsToDoHero from "@/components/things-to-do/ThingsToDoHero";
import ThingsToDoIntro from "@/components/things-to-do/ThingsToDoIntro";
import ThingsToDoBlurb from "@/components/things-to-do/ThingsToDoBlurb";
import ThingsToDoInterests from "@/components/things-to-do/ThingsToDoInterests";
import ThingsToDoFunHappens from "@/components/things-to-do/ThingsToDoFunHappens";
import ThingsToDoDestinations from "@/components/things-to-do/ThingsToDoDestinations";
import ThingsToDoWeekly from "@/components/things-to-do/ThingsToDoWeekly";
import ThingsToDoTop30 from "@/components/things-to-do/ThingsToDoTop30";
import ThingsToDoViews from "@/components/things-to-do/ThingsToDoViews";
import ThingsToDoFree from "@/components/things-to-do/ThingsToDoFree";
import ThingsToDoUnique from "@/components/things-to-do/ThingsToDoUnique";
import ThingsToDoAwardees from "@/components/things-to-do/ThingsToDoAwardees";
import ThingsToDoListingGrid from "@/components/things-to-do/ThingsToDoListingGrid";
import ThingsToDoMoreToExplore from "@/components/things-to-do/ThingsToDoMoreToExplore";

export const metadata: Metadata = {
  title: "Things to Do — Karibu",
  description:
    "Discover attractions, family fun, arts, shopping, outdoors, and free things to do across Kenya with Karibu.",
};

export default function ThingsToDoPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <ThingsToDoHero />
        <ThingsToDoIntro />
        <ThingsToDoBlurb />
        <ThingsToDoInterests />
        <ThingsToDoFunHappens />
        <ThingsToDoDestinations />
        <ThingsToDoWeekly />
        <ThingsToDoTop30 />
        <ThingsToDoViews />
        <ThingsToDoFree />
        <ThingsToDoUnique />
        <ThingsToDoAwardees />
        <ThingsToDoListingGrid />
        <ThingsToDoMoreToExplore />
      </main>
      <Footer />
    </>
  );
}
