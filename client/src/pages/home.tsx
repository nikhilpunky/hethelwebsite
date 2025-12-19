import { Hero } from "@/components/ui/hero";
import { ProductGrid } from "@/components/ui/product-grid";
import { AboutSection } from "@/components/ui/about-section";
import { Footer } from "@/components/ui/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-foreground font-sans selection:bg-primary/30 selection:text-white">
      <Hero />
      <ProductGrid />
      <AboutSection />
      <Footer />
    </div>
  );
}
