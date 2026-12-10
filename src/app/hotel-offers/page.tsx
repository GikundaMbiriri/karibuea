import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HotelOffersHero from "@/components/hotel-offers/HotelOffersHero";
import HotelOffersIntro from "@/components/hotel-offers/HotelOffersIntro";
import HotelOffersFeatured from "@/components/hotel-offers/HotelOffersFeatured";
import HotelOffersDeals from "@/components/hotel-offers/HotelOffersDeals";
import HotelOffersBudgetFriendly from "@/components/hotel-offers/HotelOffersBudgetFriendly";
import HotelOffersIncentives from "@/components/hotel-offers/HotelOffersIncentives";
import HotelOffersTripTools from "@/components/hotel-offers/HotelOffersTripTools";

export const metadata: Metadata = {
  title: "Hotel Offers — Karibu",
  description:
    "Discover hotel offers across Kenya — from Nairobi city stays to coast resorts and safari lodges.",
};

export default function HotelOffersPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HotelOffersHero />
        <HotelOffersIntro />
        <HotelOffersFeatured />
        <HotelOffersDeals />
        <HotelOffersBudgetFriendly />
        <HotelOffersIncentives />
        <HotelOffersTripTools />
      </main>
      <Footer />
    </>
  );
}
