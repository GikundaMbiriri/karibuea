import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import CommunityCulture from "@/components/CommunityCulture";
import MaraDawa from "@/components/MaraDawa";
import PassportGuides from "@/components/PassportGuides";
import DestinationNews from "@/components/DestinationNews";
import GalleryRow from "@/components/GalleryRow";
import DualPromo from "@/components/DualPromo";
import SponsoredPartners from "@/components/SponsoredPartners";
import PopularPlaces from "@/components/PopularPlaces";
import StorySection from "@/components/StorySection";
import CultureEvents from "@/components/CultureEvents";
import CityscapeFeature from "@/components/CityscapeFeature";
import WordCloud from "@/components/WordCloud";
import AlternatingStrips from "@/components/AlternatingStrips";
import WhatsOn from "@/components/WhatsOn";
import SocialGrid from "@/components/SocialGrid";
import PlanTripStrips from "@/components/PlanTripStrips";
import SportsFeature from "@/components/SportsFeature";
import InstagramFeed from "@/components/InstagramFeed";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Intro />
        <CommunityCulture />
        <MaraDawa />
        <PassportGuides />
        <DestinationNews />
        <GalleryRow />
        <DualPromo />
        <SponsoredPartners />
        <PopularPlaces />
        <StorySection />
        <CultureEvents />
        <CityscapeFeature />
        <WordCloud />
        <AlternatingStrips />
        <WhatsOn />
        <SocialGrid />
        <PlanTripStrips />
        <SportsFeature />
        <InstagramFeed />
      </main>
      <Footer />
    </>
  );
}
