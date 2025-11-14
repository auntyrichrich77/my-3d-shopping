import { Header } from "@/components/Header";
import { Hero3D } from "@/components/Hero3D";
import { ProductsGrid } from "@/components/ProductsGrid";
import { HowItWorks } from "@/components/HowItWorks";
import { ReviewsSection } from "@/components/ReviewsSection";
import { AuthCTASection } from "@/components/AuthCTASection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero3D />
      <ProductsGrid />
      <HowItWorks />
      <ReviewsSection />
      <AuthCTASection />
      <Footer />
    </div>
  );
};

export default Index;
