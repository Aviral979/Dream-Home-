import HeroCanvas from "@/components/home/HeroCanvas";
import CinematicStory from "@/components/home/CinematicStory";
import StatsBar from "@/components/home/StatsBar";

import TransformationScroll from "@/components/home/TransformationScroll";
import ModernHouseVideo from "@/components/home/ModernHouseVideo";
import GlobeSection from "@/components/home/GlobeSection";
import InstagramShowcase from "@/components/home/InstagramShowcase";
import CTA from "@/components/home/CTA";

export default function Home() {
  return (
    <>
      <HeroCanvas />
      <CinematicStory />
      <StatsBar />

      <TransformationScroll />
      <ModernHouseVideo />
      <GlobeSection />
      <InstagramShowcase />
      <CTA />
    </>
  );
}
