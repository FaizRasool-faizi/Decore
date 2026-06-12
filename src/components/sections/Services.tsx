"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, Cake, Gift, PartyPopper } from "lucide-react";

// Premium data array customized for the ultimate high-end feel
const ULTRA_SERVICES = [
  {
    id: "event-decorations",
    title: "Bespoke Backdrop & Balloon Decors",
    description: "Organic premium balloon installations, luxury fabric backdrops, custom neon glow installations, and thematic elite structures curated by master artisans.",
    icon: PartyPopper,
    tag: "Signature",
    gridClass: "md:col-span-2 md:row-span-1",
    gradient: "from-[#A86587]/20 via-[#C58BAA]/10 to-white",
    features: ["Organic Balloon Styling", "Neon Sign Integrations", "Thematic Architecture"],
  },
  {
    id: "cake-customization",
    title: "Artisanal Tiered Cakes",
    description: "Multi-layered luxury cakes crafted with precision fondant sculpting, 24k edible gold leaf accents, and premium Belgian chocolate profiles.",
    icon: Cake,
    tag: "Exquisite",
    gridClass: "md:col-span-1 md:row-span-1",
    gradient: "from-[#C58BAA]/20 via-transparent to-white",
    features: ["Fondant Sculpting", "Edible Gold Accents", "Gourmet Flavors"],
  },
  {
    id: "gift-customization",
    title: "Bespoke Luxury Gift Boxes",
    description: "Ultra-premium acrylic casing, velvet lining, fresh Holland roses, and customized engraved statement tokens curated for VIP gifting.",
    icon: Gift,
    tag: "Curated",
    gridClass: "md:col-span-1 md:row-span-1",
    gradient: "from-[#EAC7D8]/30 via-transparent to-white",
    features: ["Premium Acrylic Boxes", "Fresh Velvet Roses", "Laser Engraving"],
  },
  {
    id: "surprise-planning",
    title: "Elite Room & Proposal Surprises",
    description: "Breathtaking candlelight trails, dynamic fairy-tale ambient lighting setups, and luxurious bedroom/rooftop overhauls tailored for pure emotional impact.",
    icon: Sparkles,
    tag: "Exclusive",
    gridClass: "md:col-span-2 md:row-span-1",
    gradient: "from-[#A86587]/10 via-[#EAC7D8]/20 to-white",
    features: ["Candlelight Pathway Trails", "Ambient Mood Lighting", "Rooftop Structures"],
  },
];

// Framer Motion container orchestration configurations
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
} as const;

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      
      {/* Visual WAO Background Orbs */}
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-gradient-to-br from-[#EAC7D8]/30 to-transparent rounded-full blur-[140px] pointer-events-none animate-pulse duration-[8000ms]" />
      <div className="absolute bottom-0 left-[-10%] w-[500px] h-[500px] bg-gradient-to-tr from-[#C58BAA]/10 to-transparent rounded-full blur-[160px] pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="px-4 py-1.5 rounded-full bg-[#FFF8FB] border border-[#C58BAA]/30 text-[11px] font-bold uppercase tracking-widest text-[#A86587] shadow-inner"
          >
            ✨ Premium Offerings Catalog
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black text-[#2B2B2B] tracking-tight max-w-3xl leading-[1.15]"
          >
            What Magic Are We Creating{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A86587] via-[#C58BAA] to-[#EAC7D8]">
              For You Today?
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base text-[#2B2B2B]/60 max-w-xl font-medium"
          >
            Explore our state-of-the-art services engineered meticulously from scratch to match your ultimate dream canvas.
          </motion.p>
        </div>

        {/* Asymmetrical Luxury Bento Grid Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 auto-rows-fr"
        >
          {ULTRA_SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className={`${service.gridClass} group relative rounded-3xl p-8 bg-gradient-to-br ${service.gradient} border border-[#EAC7D8]/30 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-xl hover:border-[#A86587]/40`}
              >
                {/* Micro Animated Background Flow Effect on Card Hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />

                {/* Top Interactive Content Row */}
                <div className="flex flex-col gap-5 relative z-10">
                  <div className="flex items-center justify-between w-full">
                    <div className="w-14 h-14 rounded-2xl bg-white border border-[#EAC7D8]/50 flex items-center justify-center text-[#A86587] shadow-xs group-hover:scale-110 group-hover:bg-[#A86587] group-hover:text-white transition-all duration-300">
                      <Icon size={26} className="stroke-[1.75]" />
                    </div>
                    <span className="text-[10px] font-extrabold tracking-widest uppercase bg-white border border-[#EAC7D8]/40 text-[#2B2B2B]/70 px-3 py-1 rounded-full shadow-2xs">
                      {service.tag}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl md:text-2xl font-extrabold text-[#2B2B2B] tracking-tight group-hover:text-[#A86587] transition-colors duration-200">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#2B2B2B]/70 leading-relaxed font-medium">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Segment: Dynamic Bullet Badges & Navigation Action Trigger */}
                <div className="mt-8 pt-6 border-t border-[#EAC7D8]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                  {/* Miniature Feature Tags */}
                  <div className="flex flex-wrap gap-2 max-w-xs md:max-w-md">
                    {service.features.map((feat) => (
                      <span key={feat} className="text-[11px] font-semibold text-[#2B2B2B]/60 bg-white/60 px-2.5 py-1 rounded-md border border-black/[0.03]">
                        ✦ {feat}
                      </span>
                    ))}
                  </div>

                  {/* Absolute WAO Navigation Circle Arrow Button */}
                  <Link
                    href={`/services/${service.id}`}
                    className="w-11 h-11 rounded-full bg-white border border-[#EAC7D8]/80 flex items-center justify-center text-[#2B2B2B] shadow-2xs group-hover:bg-[#A86587] group-hover:text-white group-hover:border-[#A86587] group-hover:rotate-45 transition-all duration-300 self-end sm:self-auto shrink-0"
                    aria-label={`Learn more about ${service.title}`}
                  >
                    <ArrowUpRight size={18} className="stroke-[2.5]" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}