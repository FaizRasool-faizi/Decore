"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Maximize2, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/constants";

// Premium Portfolio Categories
const GALLERY_CATEGORIES = ["All Projects", "Grand Weddings", "Floral Sculptures", "Corporate Galas", "Intimate Soirees"];

// 19 Complete Luxury Portfolio Items mapping directly to your /media/1.jpg to 19.jpg path
const GALLERY_ITEMS = [
  {
    id: 1,
    title: "The Pastel Royal Orchid Stage",
    category: "Grand Weddings",
    src: "/media/1.jpg",
    size: "md:col-span-2 md:row-span-2", // Feature Element
  },
  {
    id: 2,
    title: "Cascading Monochromatic Rose Wall",
    category: "Floral Sculptures",
    src: "/media/2.jpg",
    size: "md:col-span-1 md:row-span-1",
  },
  {
    id: 3,
    title: "Avant-Garde Charcoal Midnight Gala",
    category: "Corporate Galas",
    src: "/media/3.jpg",
    size: "md:col-span-1 md:row-span-2", // Tall Card
  },
  {
    id: 4,
    title: "Minimalist Emerald Velvet Canopy",
    category: "Intimate Soirees",
    src: "/media/4.jpg",
    size: "md:col-span-1 md:row-span-1",
  },
  {
    id: 5,
    title: "The Glass House Canopy Symphony",
    category: "Grand Weddings",
    src: "/media/5.jpg",
    size: "md:col-span-2 md:row-span-1", // Wide Card
  },
  {
    id: 6,
    title: "Scented Wisteria Entrance Installation",
    category: "Floral Sculptures",
    src: "/media/6.jpg",
    size: "md:col-span-1 md:row-span-1",
  },
  {
    id: 7,
    title: "Luminous Obsidian Corporate Lounge",
    category: "Corporate Galas",
    src: "/media/7.jpg",
    size: "md:col-span-1 md:row-span-2", // Tall Card
  },
  {
    id: 8,
    title: "Majestic Mughal Velvet Mandap",
    category: "Grand Weddings",
    src: "/media/8.jpg",
    size: "md:col-span-2 md:row-span-1", // Wide Card
  },
  {
    id: 9,
    title: "Boho-Chic Pampas Grass Pavilion",
    category: "Intimate Soirees",
    src: "/media/9.jpg",
    size: "md:col-span-1 md:row-span-1",
  },
  {
    id: 10,
    title: "Gilded Lily Suspended Chandelier",
    category: "Floral Sculptures",
    src: "/media/10.jpg",
    size: "md:col-span-1 md:row-span-1",
  },
  {
    id: 11,
    title: "The Ivory Pearl Walkway Curation",
    category: "Grand Weddings",
    src: "/media/11.jpg",
    size: "md:col-span-2 md:row-span-2", // Feature Element
  },
  {
    id: 12,
    title: "Neon Kinetic Tech Summit Gala",
    category: "Corporate Galas",
    src: "/media/12.jpg",
    size: "md:col-span-1 md:row-span-1",
  },
  {
    id: 13,
    title: "Candlelit Secret Garden Banquet",
    category: "Intimate Soirees",
    src: "/media/13.jpg",
    size: "md:col-span-1 md:row-span-2", // Tall Card
  },
  {
    id: 14,
    title: "Crimson Hydrangea Ombre Stage",
    category: "Floral Sculptures",
    src: "/media/14.jpg",
    size: "md:col-span-1 md:row-span-1",
  },
  {
    id: 15,
    title: "Shimmering Crystal Ceiling Curation",
    category: "Grand Weddings",
    src: "/media/15.jpg",
    size: "md:col-span-2 md:row-span-1", // Wide Card
  },
  {
    id: 16,
    title: "High-Ticket Platinum Leadership Summit",
    category: "Corporate Galas",
    src: "/media/16.jpg",
    size: "md:col-span-1 md:row-span-1",
  },
  {
    id: 17,
    title: "Moody Dusk Rooftop Affair",
    category: "Intimate Soirees",
    src: "/media/17.jpg",
    size: "md:col-span-1 md:row-span-1",
  },
  {
    id: 18,
    title: "Ethereal White Tulip Infinity Stage",
    category: "Grand Weddings",
    src: "/media/18.jpg",
    size: "md:col-span-2 md:row-span-1", // Wide Card
  },
  {
    id: 19,
    title: "Blossom Canopy Seating Concept",
    category: "Floral Sculptures",
    src: "/media/19.jpg",
    size: "md:col-span-1 md:row-span-1",
  }
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [selectedImage, setSelectedImage] = useState<typeof GALLERY_ITEMS[0] | null>(null);

  const WHATSAPP_NUMBER = "923278894821";

  // Filter logic based on elite tags
  const filteredItems = GALLERY_ITEMS.filter(item => 
    activeCategory === "All Projects" || item.category === activeCategory
  );

  // Dynamic message mapping for lightbox setup query
  const getLightboxWhatsappUrl = (title: string, category: string) => {
    const message = encodeURIComponent(
      `Hello DCOR.PK, I am absolutely captivated by your gallery masterpiece: "${title}" under the [${category}] collection. Please share pricing structures and execution layout blueprints for a similar setup.`
    );
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  };

  return (
    <main className="bg-[#FAF6F6] text-[#2B2B2B] min-h-screen pt-28 pb-20 overflow-hidden">
      
      {/* SECTION 1: GALLERY HERO HEADER */}
      <section className="container mx-auto px-4 md:px-6 mb-16 text-center space-y-4">
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#A86587] bg-[#A86587]/10 px-4 py-2 rounded-full inline-block">
            Visual Couture Exhibition
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-black tracking-tight text-[#2B2B2B]">
            Our Spatial <span className="text-[#A86587] italic font-normal font-sans">Chronicles</span>
          </h1>
        </div>
        <p className="text-sm md:text-base text-[#2B2B2B]/70 max-w-xl mx-auto font-medium tracking-wide">
          A retrospective curation of elite environments, heavy structural architecture, and sensory designs crafted by our elite team.
        </p>
      </section>

      {/* SECTION 2: COUTURE MASONRY CATEGORY SELECTOR */}
      <section className="container mx-auto px-4 md:px-6 mb-12">
        <div className="flex flex-wrap justify-center items-center gap-2 md:gap-3 max-w-3xl mx-auto">
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  isActive 
                    ? "text-white z-10" 
                    : "text-[#2B2B2B]/70 bg-white border border-[#2B2B2B]/5 hover:text-[#A86587] hover:border-[#A86587]/30 shadow-sm"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeGalleryTab"
                    className="absolute inset-0 bg-[#A86587] rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: ASYMMETRICAL LUXURY PORTFOLIO MASONRY GRID */}
      <section className="container mx-auto px-4 md:px-6 mb-12">
        <motion.div 
          layout 
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 auto-rows-[280px] gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className={`group relative rounded-3xl overflow-hidden bg-white border border-[#2B2B2B]/5 shadow-md cursor-pointer ${item.size}`}
                onClick={() => setSelectedImage(item)}
              >
                {/* Visual Cover Gradient Overlays */}
                <div className="absolute inset-0 w-full h-full p-5 bg-gradient-to-b from-transparent via-black/10 to-black/50 z-10 group-hover:via-black/30 group-hover:to-black/80 transition-all duration-500 flex flex-col justify-between">
                  
                  {/* Top Corner Overlay Trigger */}
                  <div className="self-end p-2 bg-white/10 backdrop-blur-md rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white border border-white/10">
                    <Maximize2 size={14} />
                  </div>

                  {/* Info Strips */}
                  <div className="space-y-1 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-[#EAC7D8] bg-[#A86587]/40 px-2.5 py-1 rounded-full inline-block backdrop-blur-sm">
                      {item.category}
                    </span>
                    <h3 className="text-sm md:text-base text-white font-serif font-bold tracking-wide">
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Highly-Optimized Next.js Image Element */}
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-103 select-none"
                  priority={item.id <= 3}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* SECTION 4: INTERACTIVE PREVIEW LIGHTBOX OVERLAY */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-lg"
            onClick={() => setSelectedImage(null)}
          >
            {/* Close Trigger Button */}
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/5 p-3 rounded-full border border-white/10 transition-colors cursor-pointer z-50"
              onClick={() => setSelectedImage(null)}
            >
              <X size={20} />
            </button>

            {/* Lightbox Context Wrap */}
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative max-w-5xl w-full h-[75vh] md:h-[82vh] flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Fullscreen Render Stage */}
              <div className="relative w-full flex-1 rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black/40">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  fill
                  className="object-contain"
                />
              </div>

              {/* Sub-Stage Description Strip with Action Button */}
              <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white px-2">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#EAC7D8]">
                    {selectedImage.category}
                  </span>
                  <h2 className="text-lg md:text-xl font-serif font-black tracking-wide">
                    {selectedImage.title}
                  </h2>
                </div>

                {/* Dynamic WhatsApp Trigger Button inside Lightbox */}
                <div className="flex items-center gap-4 shrink-0">
                  <Button
                    asChild
                    className="rounded-full bg-[#A86587] hover:bg-[#C58BAA] text-white font-bold text-xs uppercase tracking-wider px-6 py-5 h-auto transition-all duration-300 shadow-lg shadow-[#A86587]/20 hover:scale-102"
                  >
                    <a
                      href={getLightboxWhatsappUrl(selectedImage.title, selectedImage.category)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      Inquire Setup Architecture <ArrowRight size={14} />
                    </a>
                  </Button>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}