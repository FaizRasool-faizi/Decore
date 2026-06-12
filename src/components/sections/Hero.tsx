"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const FEATURES = [
  "Same Day Service",
  "Premium Quality",
  "Lahore Coverage",
  "Affordable Packages",
];

export function Hero() {
  // Premium WhatsApp Link Setup for Instant Lead Conversion
  const WHATSAPP_NUMBER = "923278894821";
  const CUSTOM_MESSAGE = encodeURIComponent(
    "Hello DCOR.PK, I just visited your website and would love to book an out-class luxury decoration setup in Lahore. Please share your packages and available slots!"
  );
  const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${CUSTOM_MESSAGE}`;

  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden bg-[#FFF8FB] py-20 px-4 sm:px-6 lg:px-8">
      
      {/* Premium Ambient Background Animations (Floating Helium Balloons) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Balloon 1 */}
        <motion.div
          animate={{
            y: [0, -25, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[15%] left-[8%] w-32 h-40 rounded-full bg-gradient-to-b from-[#EAC7D8]/40 to-[#C58BAA]/20 blur-xs flex flex-col items-center shadow-inner"
        >
          <div className="w-1 h-8 bg-primary/20 absolute -bottom-8 rounded" />
        </motion.div>

        {/* Balloon 2 */}
        <motion.div
          animate={{
            y: [0, -35, 0],
            rotate: [0, -8, 8, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-[20%] right-[10%] w-40 h-52 rounded-full bg-gradient-to-b from-[#C58BAA]/30 to-[#A86587]/10 blur-xs flex flex-col items-center shadow-inner"
        >
          <div className="w-1 h-12 bg-primary/10 absolute -bottom-12 rounded" />
        </motion.div>

        {/* Backdrop Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px]" />
      </div>

      {/* Main Structural Hero Layout */}
      <div className="container mx-auto max-w-5xl text-center relative z-10 flex flex-col items-center gap-8">
        
        {/* High-End Target Headline Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 text-xs font-semibold uppercase tracking-widest text-accent mb-2"
        >
          ✨ Best Event Decorators in Lahore
        </motion.div>

        {/* Main H1 Semantic Hook */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#2B2B2B] max-w-4xl leading-[1.15]"
        >
          Transform Your Special Moments Into{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A86587] to-[#C58BAA]">
            Unforgettable Memories
          </span>
        </motion.h1>

        {/* Core Subtitle Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg md:text-xl text-[#2B2B2B]/80 max-w-2xl font-medium leading-relaxed"
        >
          Premium Birthday Decorations, Customized Gifts & Customized Cakes in Lahore
        </motion.p>

        {/* Call to Actions (CTAs) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mt-4"
        >
          {/* Elite WhatsApp Redirection Button */}
          <Button asChild size="lg" className="rounded-full w-full sm:w-auto px-8 h-14 text-base shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all bg-[#C58BAA] hover:bg-[#A86587] text-white">
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer" 
              className="flex items-center gap-2 cursor-pointer"
            >
              Book Now <ArrowRight size={18} />
            </a>
          </Button>

          <Button asChild variant="outline" size="lg" className="rounded-full w-full sm:w-auto px-8 h-14 text-base border-primary/30 hover:bg-primary/5 transition-all">
            <Link href="/gallery">View Gallery</Link>
          </Button>
        </motion.div>

        {/* Premium Core Feature Badges Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 w-full border-t border-[#EAC7D8]/30 pt-12 mt-8"
        >
          {/* ... keeping your clean features map untouched */}
          {FEATURES.map((feature) => (
            <div
              key={feature}
              className="flex items-center justify-center gap-2 text-sm font-semibold text-[#2B2B2B]/80"
            >
              <div className="w-5 h-5 rounded-full bg-[#EAC7D8]/40 flex items-center justify-center text-[#A86587]">
                <Check size={12} className="stroke-[3]" />
              </div>
              <span>{feature}</span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}