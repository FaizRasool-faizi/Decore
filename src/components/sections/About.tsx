"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart, ShieldCheck, Award } from "lucide-react";

const STATS = [
  { value: "500+", label: "Surprises Delivered", icon: Heart },
  { value: "100%", label: "Bespoke Customization", icon: Sparkles },
  { value: "4.9/5", label: "Client Satisfaction", icon: Award },
];

export function About() {
  return (
    <section id="about" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#FFF8FB] relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Premium Stat Cards Stack */}
          <div className="lg:col-span-5 order-2 lg:order-1 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {STATS.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="bg-white p-6 rounded-2xl border border-secondary/20 shadow-xs flex items-center gap-5"
                >
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center text-primary shrink-0">
                    <IconComponent size={22} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-extrabold text-[#2B2B2B] tracking-tight">
                      {stat.value}
                    </h4>
                    <p className="text-xs font-semibold text-[#2B2B2B]/60 tracking-wide uppercase mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: The Premium Narrative */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-primary/20 text-[11px] font-bold uppercase tracking-widest text-accent w-fit shadow-xs"
            >
              👑 Our Philosophy
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-4xl font-extrabold text-[#2B2B2B] tracking-tight leading-tight"
            >
              Crafting Premium Luxury Experiences For Lahore’s Elite Taste
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-base text-[#2B2B2B]/70 leading-relaxed font-medium"
            >
              At **DCOR.PK**, we believe your milestone celebrations shouldn't look generic. We reject mass-produced, basic event setups. Our design studio masterfully curates ultra-premium birthday decorations, custom luxury cakes, and bespoke gift curations that resonate with sophistication.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm text-[#2B2B2B]/60 leading-relaxed hidden sm:block"
            >
              From micro-gatherings to massive high-end corporate events across Lahore, we bring attention to detail that ensures your event isn't just hosted—it’s remembered. We synchronize color palettes, materials, and backdrops to produce flawless visual synergy.
            </motion.p>

            {/* Core Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-secondary/30 mt-2"
            >
              <div className="flex items-start gap-3">
                <ShieldCheck className="text-primary shrink-0 mt-0.5" size={18} />
                <div>
                  <h5 className="text-sm font-bold text-[#2B2B2B]">100% On-Time Execution Guarantee</h5>
                  <p className="text-xs text-[#2B2B2B]/60 mt-0.5">We always set up before your guests arrive.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="text-primary shrink-0 mt-0.5" size={18} />
                <div>
                  <h5 className="text-sm font-bold text-[#2B2B2B]">Zero Hidden Fees</h5>
                  <p className="text-xs text-[#2B2B2B]/60 mt-0.5">Transparent luxury packaging tailored to your budget.</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}