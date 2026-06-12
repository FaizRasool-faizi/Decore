// src/app/page.tsx

import { Hero } from "@/components/sections/Hero";
import { PromoBanner } from "@/components/sections/PromoBanner";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Gallery } from "@/components/sections/Gallery";
import { Pricing } from "@/components/sections/Pricing";

export default function HomePage() {
  return (
    <div className="relative w-full flex flex-col overflow-hidden">
      {/* Premium Ambient Introductory Block */}
      <Hero />
      
      {/* Conversion Acceleration Bridge Block */}
      <PromoBanner />

      {/* Luxury Credibility & Narrative Block */}
      <About />

      {/* Asymmetrical Interactive Bento Grid Catalog */}
      <Services />

      {/* Dynamic Filterable Luxury Masonry Portfolio Grid */}
      <Gallery />

      {/* High-End Selective Package Investment Tiers */}
      <Pricing />
      
      {/* Next modules will be appended here:
         - Infinite Trust Client Reviews / Testimonials Reel
         - Structural Premium Footer Brand Link Setups
      */}
    </div>
  );
}