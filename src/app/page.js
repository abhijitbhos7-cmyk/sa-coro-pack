import HeroSection from "@/components/home/HeroSection";
import StatsStrip from "@/components/home/StatsStrip";
import FeaturesGrid from "@/components/home/FeaturesGrid";
import ProductCategories from "@/components/home/ProductCategories";
import IndustriesSection from "@/components/home/IndustriesSection";
import ProcessStrip from "@/components/home/ProcessStrip";
import Testimonials from "@/components/home/Testimonials";

export default function HomePage() {
  return (
    <div className="relative">
      <HeroSection />

      <div
        id="home-content"
        className="relative z-10 overflow-x-clip bg-white shadow-[0_-24px_60px_rgba(0,0,0,0.35)]"
      >
        <StatsStrip />
        <FeaturesGrid />
        <ProductCategories />
        <IndustriesSection />
        <ProcessStrip />
        <Testimonials />
      </div>
    </div>
  );
}