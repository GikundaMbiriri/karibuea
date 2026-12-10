import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FoodDrinkHero from "@/components/food/FoodDrinkHero";
import FoodDrinkIntro from "@/components/food/FoodDrinkIntro";
import FoodDrinkAwardees from "@/components/food/FoodDrinkAwardees";
import FoodDrinkGuides from "@/components/food/FoodDrinkGuides";
import FoodDrinkLateNight from "@/components/food/FoodDrinkLateNight";
import FoodDrinkJoints from "@/components/food/FoodDrinkJoints";
import FoodDrinkBlurb from "@/components/food/FoodDrinkBlurb";
import FoodDrinkGrid from "@/components/food/FoodDrinkGrid";
import FoodDrinkSipVote from "@/components/food/FoodDrinkSipVote";
import FoodDrinkListings from "@/components/food/FoodDrinkListings";
import FoodDrinkListingGrid from "@/components/food/FoodDrinkListingGrid";
import FoodDrinkMoreToExplore from "@/components/food/FoodDrinkMoreToExplore";

export const metadata: Metadata = {
  title: "Food & Drink — Karibu",
  description:
    "Discover Kenya's restaurants, bars, Swahili kitchens, steakhouses, seafood, and desserts with Karibu.",
};

export default function FoodDrinkPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <FoodDrinkHero />
        <FoodDrinkIntro />
        <FoodDrinkAwardees />
        <FoodDrinkGuides />
        <FoodDrinkLateNight />
        <FoodDrinkJoints />
        <FoodDrinkBlurb />
        <FoodDrinkGrid />
        <FoodDrinkSipVote />
        <FoodDrinkListings />
        <FoodDrinkListingGrid />
        <FoodDrinkMoreToExplore />
      </main>
      <Footer />
    </>
  );
}
