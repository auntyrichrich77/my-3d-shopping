import { Header } from "@/components/Header";
import { ProductsGrid } from "@/components/ProductsGrid";
import { Footer } from "@/components/Footer";

const Products = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-20">
        <ProductsGrid />
      </div>
      <Footer />
    </div>
  );
};

export default Products;

