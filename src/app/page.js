import HeroSection from "@/components/home/HeroSection";
import StatsStrip from "@/components/home/StatsStrip";
import FeaturesGrid from "@/components/home/FeaturesGrid";
import ProductCategories from "@/components/home/ProductCategories";
import IndustriesSection from "@/components/home/IndustriesSection";
import ProcessStrip from "@/components/home/ProcessStrip";
import Testimonials from "@/components/home/Testimonials";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsStrip />
      <FeaturesGrid />
      <ProductCategories />
      <IndustriesSection />
      <ProcessStrip />
      <Testimonials />
    </>
  );
}