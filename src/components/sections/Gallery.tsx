"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, ArrowUpRight } from "lucide-react";

const GALLERY_CATEGORIES = ["All Design Vault", "Luxury Boxes", "Velvet Hampers", "VIP Curations"];

const LOCAL_GIFTS = Array.from({ length: 19 }, (_, i) => {
  const id = i + 1;
  const categories = ["Luxury Boxes", "Velvet Hampers", "VIP Curations"];
  const locations = ["DHA Phase 6, Lahore", "Gulberg III, Lahore", "Model Town, Lahore", "Bahria Town, Lahore"];
  const premiumTitles = [
    "Royal Velvet Blossom Hamper",
    "Bespoke Acrylic Token Casing",
    "Elite Midnight Surprise Box",
    "Blush Pink Anniversary Trousseau",
    "Premium Gold Leaf Keepsake Box",
    "Preserved Holland Rose Trunk",
    "Signature Custom VIP Box Set",
    "Luxury Crystalized Gift Enclosure",
    "Classic Pearl Trimmed Hamper",
    "Imperial Chocolate & Floral Vault",
  ];

  // Alternating structural aspect ratios for the elegant organic stream look
  const dimensions = id % 3 === 0 
    ? { width: "w-full md:w-[420px]", aspect: "aspect-[3/4]" } 
    : id % 3 === 1 
    ? { width: "w-full md:w-[540px]", aspect: "aspect-[16/10]" } 
    : { width: "w-full md:w-[380px]", aspect: "aspect-square" };

  return {
    id,
    category: categories[id % categories.length],
    title: premiumTitles[id % premiumTitles.length] + ` (Ed. 0${id})`,
    location: locations[id % locations.length],
    image: `/media/${id}.jpg`,
    ...dimensions
  };
});

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All Design Vault");

  // Filter items first, then slice to strictly show only top 6 on landing page
  const filteredItems = LOCAL_GIFTS.filter(
    (item) => activeCategory === "All Design Vault" || item.category === activeCategory
  ).slice(0, 6);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-white relative overflow-hidden">
      
      {/* Editorial Branding Accent */}
      <div className="absolute right-10 top-24 text-[12vw] font-black text-[#2B2B2B]/[0.02] uppercase tracking-tighter select-none pointer-events-none font-serif">
        Exquisite
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Sleek Top Panel */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-20 border-b border-[#EAC7D8]/30 pb-10">
          <div className="max-w-xl flex flex-col gap-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#A86587] flex items-center gap-1.5">
              <Sparkles size={14} className="animate-spin duration-3000" /> Signature Creation Reels
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#2B2B2B] tracking-tight">
              The <span className="italic text-[#A86587]">Gifting</span> Showcase
            </h2>
            <p className="text-sm md:text-base text-[#2B2B2B]/60 font-medium mt-2 leading-relaxed">
              Skip the ordinary. Take a glance at our handpicked luxury hampers, handcrafted premium casing layouts, and VIP floral boxes.
            </p>
          </div>

          {/* Luxury Floating Tabs */}
          <div className="flex flex-wrap gap-3">
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative px-6 py-2.5 text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                  activeCategory === category ? "text-[#A86587]" : "text-[#2B2B2B]/50 hover:text-[#2B2B2B]"
                }`}
              >
                {category}
                {activeCategory === category && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#A86587]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Fluid Flex Flow Canvas (Limited to 6 Items) */}
        <div className="w-full overflow-hidden">
          <motion.div 
            layout 
            className="flex flex-wrap items-center justify-center gap-10 md:gap-14"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 50, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95, y: 30 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  key={item.id}
                  className={`${item.width} shrink-0 group flex flex-col gap-4`}
                >
                  <div className={`relative ${item.aspect} w-full rounded-2xl overflow-hidden bg-[#FFF8FB] border border-[#EAC7D8]/20 shadow-xs group-hover:shadow-2xl transition-all duration-500`}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-w-768px) 100vw, 40vw"
                      className="object-cover object-center grayscale-[20%] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-700 ease-out"
                    />
                    <span className="absolute top-4 left-4 z-10 text-[9px] font-bold tracking-widest uppercase bg-white/90 backdrop-blur-md text-[#2B2B2B] px-3 py-1.5 rounded-md shadow-xs">
                      {item.category}
                    </span>
                  </div>

                  <div className="flex justify-between items-start px-1">
                    <div className="flex flex-col gap-1 max-w-[80%]">
                      <h3 className="text-base font-bold text-[#2B2B2B] group-hover:text-[#A86587] transition-colors duration-300 tracking-tight leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#2B2B2B]/50 font-semibold flex items-center gap-1">
                        <span>📍</span> {item.location}
                      </p>
                    </div>

                    <div className="w-8 h-8 rounded-full border border-[#EAC7D8] flex items-center justify-center text-[#2B2B2B]/40 group-hover:text-[#A86587] group-hover:border-[#A86587] group-hover:bg-[#FFF8FB] transition-all duration-300 shrink-0">
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Luxury "View All" CTA Trigger Bridge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full flex justify-center mt-20"
        >
          <Link 
            href="/gallery" 
            className="group flex items-center gap-3 bg-[#2B2B2B] hover:bg-[#A86587] text-white text-xs font-bold uppercase tracking-widest px-8 py-4 rounded-full shadow-lg transition-all duration-300 hover:scale-[1.03]"
          >
            Explore All 19 Masterpieces
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}