import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EventsHero from "@/components/events/EventsHero";
import EventsIntro from "@/components/events/EventsIntro";
import EventsCategories from "@/components/events/EventsCategories";
import EventsListing from "@/components/events/EventsListing";
import EventsFeatured from "@/components/events/EventsFeatured";
import EventsUpcoming from "@/components/events/EventsUpcoming";
import EventsExploreKenya from "@/components/events/EventsExploreKenya";

export const metadata: Metadata = {
  title: "Events — Karibu",
  description:
    "Discover festivals, concerts, sports, and free happenings across Kenya. Plan your dates with Karibu.",
};

export default function EventsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <EventsHero />
        <EventsIntro />
        <EventsCategories />
        <EventsListing />
        <EventsFeatured />
        <EventsUpcoming />
        <EventsExploreKenya />
      </main>
      <Footer />
    </>
  );
}
