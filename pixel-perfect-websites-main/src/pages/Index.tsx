import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FreeClassesSection from "@/components/FreeClassesSection";
import StatsSection from "@/components/StatsSection";
import ProcessSection from "@/components/ProcessSection";
import ProductsSection from "@/components/ProductsSection";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import StorySection from "@/components/StorySection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <HeroSection />
      <FreeClassesSection />
      <StatsSection />
      <ProcessSection />
      <ProductsSection />
      <PricingSection />
      <TestimonialsSection />
      <StorySection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
