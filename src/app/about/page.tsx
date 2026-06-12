"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Heart, Sparkles, Target, Award, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const STATS = [
  { label: "Elite Surprises", value: "500+" },
  { label: "Luxury Themes", value: "120+" },
  { label: "Client Love", value: "4.9/5" },
];

const TEAM = [
  {
    name: "Ayesha Khan",
    role: "Lead Floral Architect",
    image: "/media/2.jpg",
  },
  {
    name: "Zainab Malik",
    role: "Event Strategy Head",
    image: "/media/3.jpg",
  },
  {
    name: "Hamza Sheikh",
    role: "Technical Execution",
    image: "/media/4.jpg",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#FAF6F6] text-[#2B2B2B] min-h-screen pt-28 pb-20 overflow-hidden">
      
      {/* 1. HERO SECTION: THE "LOVE IMPACT" HOOK */}
      <section className="container mx-auto px-4 md:px-6 mb-24">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-bold uppercase tracking-[0.3em] text-[#A86587] bg-[#A86587]/10 px-4 py-2 rounded-full inline-block"
          >
            The Heart Behind the Art
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-7xl font-serif font-black tracking-tight leading-tight"
          >
            We Create the <span className="text-[#A86587] italic font-normal font-sans">Love Impact</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-xl text-[#2B2B2B]/70 max-w-2xl mx-auto font-medium"
          >
            At DCOR.PK, we don't just arrange flowers or balloons. We build emotional landscapes where memories are etched into hearts forever.
          </motion.p>
        </div>
      </section>

      {/* 2. FOUNDER SECTION: ASYMMETRICAL LUXURY */}
      <section className="container mx-auto px-4 md:px-6 mb-32">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Founder Image Container */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="aspect-[4/5] relative rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
              <Image 
                src="/media/1.jpg" // Using your first local image as Founder placeholder
                alt="Founder of DCOR.PK"
                fill
                className="object-cover"
              />
            </div>
            {/* Aesthetic Badge */}
            <div className="absolute -bottom-10 -right-6 md:right-10 bg-[#2B2B2B] text-white p-8 rounded-2xl shadow-xl max-w-[200px]">
              <p className="text-[10px] uppercase tracking-widest text-[#EAC7D8] mb-2">The Visionary</p>
              <h3 className="text-xl font-serif font-bold">Faiz Ahmad</h3>
              <p className="text-xs text-white/60 mt-1 italic">Chief Design Architect</p>
            </div>
          </motion.div>

          {/* Founder Text */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-serif font-bold leading-tight">
                Luxury is a <span className="text-[#A86587]">Feeling</span>, Not a Price Tag.
              </h2>
              <p className="text-base md:text-lg text-[#2B2B2B]/80 leading-relaxed">
                "I started DCOR.PK with a simple belief: every milestone deserves to be treated like a royal event. Whether it's a simple anniversary or a grand wedding, my mission is to deliver an 'Out-Class' experience that Lahore has never seen before."
              </p>
              <p className="text-base md:text-lg text-[#2B2B2B]/80 leading-relaxed italic">
                "Our 'Love Impact' philosophy ensures that when your loved one walks into the room, the first thing they feel is pure, unfiltered magic."
              </p>
            </div>

            <div className="flex flex-wrap gap-8">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-black text-[#A86587]">{stat.value}</p>
                  <p className="text-xs uppercase tracking-widest font-bold text-[#2B2B2B]/40">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. CORE VALUES SECTION: DARK LUXURY GRID */}
      <section className="bg-[#2B2B2B] text-white py-24 rounded-[3.5rem] mx-4 md:mx-8 px-6 md:px-12 mb-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#A86587]/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-[#A86587] rounded-2xl flex items-center justify-center mx-auto shadow-lg">
              <Target className="text-white" size={28} />
            </div>
            <h3 className="text-2xl font-serif font-bold">Absolute Precision</h3>
            <p className="text-sm text-white/60 leading-relaxed">
              We measure every inch and coordinate every color to ensure the final setup looks like a render.
            </p>
          </div>

          <div className="space-y-4">
            <div className="w-16 h-16 bg-[#EAC7D8] rounded-2xl flex items-center justify-center mx-auto shadow-lg">
              <Heart className="text-[#2B2B2B]" size={28} />
            </div>
            <h3 className="text-2xl font-serif font-bold">Love Impact</h3>
            <p className="text-sm text-white/60 leading-relaxed">
              Our designs are psychologically structured to trigger joy, wonder, and emotional connection.
            </p>
          </div>

          <div className="space-y-4">
            <div className="w-16 h-16 bg-[#FFF] rounded-2xl flex items-center justify-center mx-auto shadow-lg">
              <Award className="text-[#A86587]" size={28} />
            </div>
            <h3 className="text-2xl font-serif font-bold">Unmatched Luxury</h3>
            <p className="text-sm text-white/60 leading-relaxed">
              Sourcing the rarest materials in Lahore to bring a world-class aesthetic to your doorstep.
            </p>
          </div>
        </div>
      </section>

      {/* 4. TEAM SECTION: THE CREATIVE FORCE */}
      <section className="container mx-auto px-4 md:px-6 mb-32">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="max-w-xl space-y-4">
            <h2 className="text-3xl md:text-5xl font-serif font-bold">Meet the <span className="italic">Artists</span></h2>
            <p className="text-base text-[#2B2B2B]/60 font-medium">The skilled hands and creative minds that turn moodboards into breathtaking spatial realities.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {TEAM.map((member, idx) => (
            <motion.div 
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative flex flex-col gap-4"
            >
              <div className="aspect-[3/4] relative rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 ease-out border border-[#2B2B2B]/5">
                <Image 
                  src={member.image} 
                  alt={member.name} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <div className="px-2">
                <h4 className="text-xl font-bold font-serif">{member.name}</h4>
                <p className="text-xs uppercase tracking-widest text-[#A86587] font-bold">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. CALL TO ACTION: THE LOVE IMPACT CLOSURE */}
      <section className="container mx-auto px-4 md:px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-10 py-20 border-t border-[#2B2B2B]/10">
          <Sparkles className="text-[#A86587] mx-auto animate-pulse" size={40} />
          <h2 className="text-3xl md:text-5xl font-serif font-black">Ready to Start Your Story?</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg" className="rounded-full bg-[#2B2B2B] hover:bg-[#A86587] text-white px-8 h-14">
              <Link href="/booking" className="flex items-center gap-2">
                Begin Your Surprise <ArrowUpRight size={18} />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full border-[#A86587] text-[#A86587] hover:bg-[#A86587]/10 px-8 h-14">
              <Link href="/gallery">Explore Our Work</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}