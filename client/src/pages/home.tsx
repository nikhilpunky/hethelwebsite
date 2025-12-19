import { lazy, Suspense } from "react";

const Hero = lazy(() => import("@/components/ui/hero"));
const ProductGrid = lazy(() => import("@/components/ui/product-grid"));
const AboutSection = lazy(() => import("@/components/ui/about-section"));
const Footer = lazy(() => import("@/components/ui/footer"));

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-foreground font-sans selection:bg-primary/30 selection:text-white">
      <Suspense fallback={<div className="h-screen bg-black flex items-center justify-center"><div className="text-primary">Loading...</div></div>}>
        <Hero />
      </Suspense>
      <Suspense fallback={<div className="py-32 bg-background flex items-center justify-center"><div className="text-primary">Loading collection...</div></div>}>
        <ProductGrid />
      </Suspense>
      <Suspense fallback={<div className="py-32 bg-gradient-to-b from-black to-gray-950 flex items-center justify-center"><div className="text-primary">Loading...</div></div>}>
        <AboutSection />
      </Suspense>
      <Suspense fallback={<div className="py-16 bg-black flex items-center justify-center"><div className="text-primary">Loading...</div></div>}>
        <Footer />
      </Suspense>
    </div>
  );
}
