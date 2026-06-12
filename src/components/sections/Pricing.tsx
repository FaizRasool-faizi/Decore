"use client";

import { motion } from "framer-motion";
import { Check, HelpCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const PACKAGES = [
  {
    name: "Classic Velvet",
    price: "Rs. 15,000+",
    description: "Perfect for elegant, minimalist premium single-box custom gifting layouts.",
    features: [
      "Premium Imported Rigid Box Casing",
      "Fresh Local Flower Alignment",
      "Custom Engraved Acrylic Token",
      "Standard Handcrafted Card",
      "Same-Day Safe Delivery in Lahore",
    ],
    popular: false,
    gradient: "from-white to-[#FFF8FB]",
  },
  {
    name: "Imperial Vault",
    price: "Rs. 35,000+",
    description: "Our signature bestseller. Fully tailored multi-product luxury experience boxes.",
    features: [
      "Ultra-Premium Velvet / Acrylic Trunk",
      "Premium Preserved Holland Roses",
      "24k Gold Foil Personalized Typography",
      "Customized Premium Chocolates/Tokens",
      "VIP Dedicated Delivery Fleet",
      "Midnight Delivery Slot Availability",
    ],
    popular: true,
    gradient: "from-[#FFF8FB] via-[#EAC7D8]/20 to-[#C58BAA]/10",
  },
  {
    name: "Majestic VIP",
    price: "Custom Quote",
    description: "The ultimate tier. Complete structural customization with zero boundaries.",
    features: [
      "Bespoke Wooden/Leather Casing Setups",
      "Exotic Floral Architecture & Styling",
      "100% Tailored High-End Luxury Keepsakes",
      "Dedicated Design Specialist Assigned",
      "Premium Video/Photo Capture of Delivery",
      "White-Glove VIP Security Concierge",
    ],
    popular: false,
    gradient: "from-white to-[#A86587]/5",
  },
];

export function Pricing() {
  const WHATSAPP_NUMBER = "923278894821";

  return (
    <section id="pricing" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#FFF8FB] relative overflow-hidden">
      
      {/* Background Soft Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C58BAA]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center gap-4 mb-20">
          <span className="px-4 py-1.5 rounded-full bg-white border border-[#C58BAA]/30 text-[11px] font-bold uppercase tracking-widest text-[#A86587] shadow-2xs">
            💎 Investment Tiers
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#2B2B2B] tracking-tight">
            Select Your <span className="italic text-[#A86587]">Luxury</span> Package
          </h2>
          <p className="text-sm md:text-base text-[#2B2B2B]/60 max-w-lg font-medium">
            Transparent premium packaging designed carefully to align with your high-end aesthetic preferences.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PACKAGES.map((pkg, index) => {
            // Dynamic Contextual Message Mapping for each tier
            const customMessage = encodeURIComponent(
              `Hello DCOR.PK, I am highly interested in securing your elite "${pkg.name}" tier package. Please check scheduling availability and guide me through the custom curation process.`
            );
            const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${customMessage}`;

            return (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -10 }}
                className={`relative rounded-3xl p-8 bg-gradient-to-b ${pkg.gradient} border ${
                  pkg.popular ? "border-[#A86587] shadow-xl" : "border-[#EAC7D8]/40 shadow-xs"
                } flex flex-col justify-between transition-all duration-400 overflow-hidden`}
              >
                {/* Most Popular Visual Indicator Ribbon */}
                {pkg.popular && (
                  <div className="absolute top-4 right-4 bg-[#A86587] text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full shadow-xs">
                    ★ Bestseller
                  </div>
                )}

                {/* Package Meta Info */}
                <div>
                  <h3 className="text-xl font-bold text-[#2B2B2B] tracking-tight mb-2">
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-[#2B2B2B]/60 font-medium mb-6 leading-relaxed min-h-[40px]">
                    {pkg.description}
                  </p>
                  
                  {/* Price Display */}
                  <div className="flex items-baseline gap-1 mb-8 border-b border-[#EAC7D8]/20 pb-6">
                    <span className="text-3xl sm:text-4xl font-black text-[#2B2B2B] tracking-tight">
                      {pkg.price}
                    </span>
                    {pkg.price !== "Custom Quote" && (
                      <span className="text-xs font-bold text-[#2B2B2B]/40">/ Starting</span>
                    )}
                  </div>

                  {/* Features Bullet Point Loops */}
                  <ul className="flex flex-col gap-3.5 mb-8">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-xs sm:text-sm font-medium text-[#2B2B2B]/80">
                        <div className="w-4 h-4 rounded-full bg-[#A86587]/10 text-[#A86587] flex items-center justify-center shrink-0 mt-0.5">
                          <Check size={10} className="stroke-[3]" />
                        </div>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Call Button */}
                <Button
                  asChild
                  className={`w-full h-12 rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 ${
                    pkg.popular
                      ? "bg-[#A86587] hover:bg-[#C58BAA] text-white shadow-md"
                      : "bg-white border border-[#EAC7D8] text-[#2B2B2B] hover:bg-[#FFF8FB] hover:border-[#A86587]"
                  }`}
                >
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Inquire Package <ArrowRight size={14} />
                  </a>
                </Button>
              </motion.div>
            );
          })}
        </div>

        {/* Footnote Notice */}
        <div className="flex items-center justify-center gap-2 mt-12 text-center text-xs font-semibold text-[#2B2B2B]/50">
          <HelpCircle size={14} className="text-[#A86587]" />
          <span>Customizations can modify the final setup value. Delivery outside Lahore is subject to request.</span>
        </div>

      </div>
    </section>
  );
}