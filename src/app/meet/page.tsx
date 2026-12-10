import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MeetHero from "@/components/meet/MeetHero";
import MeetIntro from "@/components/meet/MeetIntro";
import MeetIncentives from "@/components/meet/MeetIncentives";
import MeetBookCta from "@/components/meet/MeetBookCta";
import MeetCreativeHub from "@/components/meet/MeetCreativeHub";
import MeetVenues from "@/components/meet/MeetVenues";
import MeetWhyKenya from "@/components/meet/MeetWhyKenya";
import MeetVenuesVendors from "@/components/meet/MeetVenuesVendors";
import MeetInfraToolkit from "@/components/meet/MeetInfraToolkit";
import MeetPromoGrid from "@/components/meet/MeetPromoGrid";

export const metadata: Metadata = {
  title: "Meet — Karibu",
  description:
    "Plan meetings and events in Kenya — venues, RFPs, event services, and meeting incentives.",
};

export default function MeetPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <MeetHero />
        <MeetIntro />
        <MeetIncentives />
        <MeetBookCta />
        <MeetCreativeHub />
        <MeetVenues />
        <MeetWhyKenya />
        <MeetVenuesVendors />
        <MeetInfraToolkit />
        <MeetPromoGrid />
      </main>
      <Footer />
    </>
  );
}
