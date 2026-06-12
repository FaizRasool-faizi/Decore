"use client";

import { motion } from "framer-motion";
import { 
  Sparkles, 
  Crown, 
  Flower2, 
  Layers, 
  ArrowUpRight, 
  Gem, 
  CheckCircle2 
} from "lucide-react";
import { Button } from "@/components/ui/button";

// Elite Premium Services Data Array
const LUXURY_SERVICES = [
  {
    id: "01",
    title: "Bespoke Wedding & Gala Curation",
    tagline: "Unforgettable Grandeur",
    description: "Transforming massive venues into living, breathing masterworks. From ceiling-suspended floral installations to custom structural builds, we design weddings that become cultural reference points.",
    icon: Crown,
    features: ["Immersive Theme Conceptualization", "Custom Spatial Architecture", "VVIP Seating & Stage Blueprints"],
    bgTint: "bg-[#EAC7D8]/10",
  },
  {
    id: "02",
    title: "Couture Floral Sculpting",
    tagline: "Nature, Elevated",
    description: "Floral design isn't just arrangement; it's high-art orchestration. We procure rarest seasonal flora globally to build cascading, architectural floral sculptures that radiate elite opulence.",
    icon: Flower2,
    features: ["Exotic Flora Global Sourcing", "Monochromatic & Gradient Palettes", "Live Scent & Visual Styling"],
    bgTint: "bg-[#A86587]/5",
  },
  {
    id: "03",
    title: "Premium Corporate Spatial Branding",
    tagline: "Corporate But Luxury",
    description: "Aesthetic spaces for brand launches, high-ticket corporate galas, and global summits. We fuse your corporate identity with sophisticated dark-charcoal minimal or avant-garde luxury setups.",
    icon: Layers,
    features: ["Brand Identity Spatial Fusion", "Sleek Avant-Garde Lounges", "Immersive Audio-Visual Mapping"],
    bgTint: "bg-[#2B2B2B]/5",
  },
  {
    id: "04",
    title: "Ambient Light & Scenic Direction",
    tagline: "Atmosphere Architecture",
    description: "Light dictates emotion. Our expert lighting designers curate cinematic illumination profiles that seamlessly transition from dusk to late-night party mode, highlighting every luxury finish.",
    icon: Sparkles,
    features: ["Cinematic Intelligent Lighting", "Dynamic Architectural Uplighting", "Immersive Special Effects Design"],
    bgTint: "bg-[#EAC7D8]/20",
  },
];

// Structural Process Journey Steps
const REFINED_PROCESS = [
  {
    step: "I",
    phase: "The Creative Consultation",
    detail: "We sit down with high-end moodboards, exploring your internal psychology, style alignment, and absolute wild ideas to forge a unique baseline."
  },
  {
    step: "II",
    phase: "Spatial 3D Concept Drafting",
    detail: "Our design engineers map out precise physical layouts, color swatches, and structural renders so you know exactly how the luxury feels."
  },
  {
    step: "III",
    phase: "Elite Crafting & Execution",
    detail: "From sourcing imported materials to on-site production choreography, our master-craftsmen execute the vision down to the millimeter."
  }
];

export default function ServicesPage() {
  const WHATSAPP_NUMBER = "923278894821";

  // Banner consultation message setup
  const bannerMessage = encodeURIComponent(
    "Hello DCOR.PK, I am ready to initiate a premium design mapping consultation for an upcoming event execution. Please share available breakout slots!"
  );
  const bannerWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${bannerMessage}`;

  // Animation Variant Configurations with 'as const' to resolve TypeScript string literal widening
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  } as const;

  const staggerContainer = {
    animate: { transition: { staggerChildren: 0.15 } }
  } as const;

  return (
    <main className="bg-[#FAF6F6] text-[#2B2B2B] min-h-screen pt-28 pb-20 overflow-hidden">
      
      {/* SECTION 1: LUXURY HEADER HERO */}
      <section className="container mx-auto px-4 md:px-6 mb-24 relative">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#EAC7D8]/30 rounded-full blur-3xl -z-10 animate-pulse" />
        
        <motion.div 
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="max-w-4xl mx-auto text-center space-y-6"
        >
          <motion.span 
            variants={fadeInUp} 
            className="text-xs font-bold uppercase tracking-[0.3em] text-[#A86587] bg-[#A86587]/10 px-4 py-2 rounded-full inline-block"
          >
            Our Crafted Expertises
          </motion.span>
          
          <motion.h1 
            variants={fadeInUp}
            className="text-4xl md:text-6xl font-serif font-black tracking-tight leading-[1.1] text-[#2B2B2B]"
          >
            We Don’t Create Events.<br/>
            <span className="text-[#A86587] italic font-normal font-sans">We Author Masterpieces.</span>
          </motion.h1>
          
          <motion.p 
            variants={fadeInUp}
            className="text-base md:text-lg text-[#2B2B2B]/70 max-w-2xl mx-auto font-medium tracking-wide"
          >
            Every line, every flower petal, every dynamic light beam is structured with obsessive attention to detail for clients who refuse the ordinary.
          </motion.p>
        </motion.div>
      </section>

      {/* SECTION 2: ALTERNATING LUXURY SERVICES DISPLAY */}
      <section className="container mx-auto px-4 md:px-6 mb-32">
        <motion.div 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="space-y-20 md:space-y-28"
        >
          {LUXURY_SERVICES.map((service, index) => {
            const IconComponent = service.icon;
            const isEven = index % 2 === 0;

            // Context-Driven message formulation for individual services
            const serviceMessage = encodeURIComponent(
              `Hello DCOR.PK, I'm reviewing your design options and would love to inquire about package architectures for the "${service.title}" service.`
            );
            const serviceWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${serviceMessage}`;

            return (
              <motion.div
                key={service.id}
                variants={fadeInUp}
                className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-10 md:gap-16 items-center`}
              >
                {/* Visual Accent Box */}
                <div className={`w-full md:w-1/2 aspect-[4/3] ${service.bgTint} rounded-3xl p-8 md:p-12 flex flex-col justify-between border border-[#2B2B2B]/5 shadow-sm relative group overflow-hidden`}>
                  <div className="absolute inset-0 bg-[#A86587]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  {/* Top Row inside box */}
                  <div className="flex justify-between items-start z-10">
                    <div className="p-4 bg-white rounded-2xl shadow-sm text-[#A86587]">
                      <IconComponent size={28} strokeWidth={1.5} />
                    </div>
                    <span className="text-5xl md:text-6xl font-serif font-black opacity-10 tracking-tighter text-[#2B2B2B]">
                      {service.id}
                    </span>
                  </div>

                  {/* Bottom Row Text Inside Box */}
                  <div className="z-10 mt-12 md:mt-0">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#A86587]/80 block mb-1">
                      {service.tagline}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#2B2B2B]">
                      {service.title}
                    </h3>
                  </div>
                </div>

                {/* Conceptual Content Details */}
                <div className="w-full md:w-1/2 space-y-6 px-2 md:px-6">
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#A86587]">
                    The Experience Paradigm
                  </h4>
                  <p className="text-base text-[#2B2B2B]/80 leading-relaxed font-medium">
                    {service.description}
                  </p>

                  {/* Micro Bullet Feature Grid */}
                  <div className="grid grid-cols-1 gap-3 pt-2">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-3 text-sm font-semibold text-[#2B2B2B]/90">
                        <CheckCircle2 size={16} className="text-[#A86587] flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Premium Action CTA Anchor Linked directly to WhatsApp */}
                  <div className="pt-4">
                    <Button asChild variant="link" className="p-0 text-xs font-bold uppercase tracking-widest text-[#2B2B2B] hover:text-[#A86587] flex items-center gap-2 group transition-colors">
                      <a href={serviceWhatsappUrl} target="_blank" rel="noopener noreferrer">
                        Inquire For Design Architecture
                        <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* SECTION 3: THE COUTURE EXPERIENCE PROCESS JOURNEY */}
      <section className="bg-[#2B2B2B] text-white py-24 rounded-[3rem] mx-4 md:mx-8 px-6 md:px-12 shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-[#A86587]/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-20">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#EAC7D8]">
              Methodology Blueprint
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold tracking-tight">
              The Journey To Elegance
            </h2>
          </div>

          {/* Luxury Step Process Horizontal Flex Line */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 relative">
            {REFINED_PROCESS.map((proc, idx) => (
              <div key={proc.step} className="relative flex flex-col space-y-4 group">
                {/* Horizontal line for desktop connectivity divider */}
                {idx < 2 && (
                  <div className="hidden md:block absolute top-7 left-[60%] right-[-40%] h-[1px] bg-white/10 z-0 group-hover:bg-[#A86587]/50 transition-colors duration-500" />
                )}
                
                {/* Step Circle Indicator */}
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#EAC7D8] font-serif font-black text-lg z-10 transition-all duration-500 group-hover:bg-[#A86587] group-hover:text-white group-hover:scale-105 shadow-md">
                  {proc.step}
                </div>

                {/* Text Blocks */}
                <div className="space-y-2 z-10 pt-2">
                  <h4 className="text-lg font-bold font-serif tracking-wide text-white group-hover:text-[#EAC7D8] transition-colors">
                    {proc.phase}
                  </h4>
                  <p className="text-xs md:text-sm text-white/60 leading-relaxed font-medium">
                    {proc.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: HIGH TICKET CONVERTING ACTION CALL BANNER */}
      <section className="container mx-auto px-4 md:px-6 mt-28 text-center">
        <div className="max-w-2xl mx-auto space-y-8 bg-white border border-[#2B2B2B]/5 p-10 md:p-14 rounded-[2.5rem] shadow-xl relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#EAC7D8]/40 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-3">
            <Gem size={32} className="mx-auto text-[#A86587] animate-bounce" strokeWidth={1.2} />
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-[#2B2B2B]">
              Ready To Sculpt Vision?
            </h2>
            <p className="text-sm text-[#2B2B2B]/70 max-w-md mx-auto font-medium">
              Slots for seasonal premium luxury execution are highly finite. Secure your creative mapping consultation now.
            </p>
          </div>

          <div>
            <Button asChild className="rounded-full px-8 py-6 h-auto bg-[#2B2B2B] hover:bg-[#A86587] text-white text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-xl shadow-black/10 hover:scale-103">
              <a href={bannerWhatsappUrl} target="_blank" rel="noopener noreferrer" className="cursor-pointer">
                Initialize Consultation Breakout
              </a>
            </Button>
          </div>
        </div>
      </section>

    </main>
  );
}