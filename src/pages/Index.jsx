import { Header } from "@/components/Header";
import { Hero3D } from "@/components/Hero3D";
import { ProductsGrid } from "@/components/ProductsGrid";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero3D />
      <ProductsGrid />
      <Footer />
    </div>
  );
};

export default Index;
