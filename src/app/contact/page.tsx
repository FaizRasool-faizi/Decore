"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, Sparkles } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    eventType: "Grand Wedding & Gala Curation",
    vision: "",
  });

  const WHATSAPP_NUMBER = "923278894821";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Formatting the form data beautifully for WhatsApp markdown
    const message = encodeURIComponent(
      `✨ *NEW LUXURY DESIGN BRIEF* ✨\n\n` +
      `👤 *Client Name:* ${formData.name}\n` +
      `📧 *Email Address:* ${formData.email}\n` +
      `📞 *Contact Number:* ${formData.phone}\n` +
      `📅 *Target Event Date:* ${formData.eventDate}\n` +
      `🏛️ *Exhibition Type:* ${formData.eventType}\n\n` +
      `📝 *The Vision Narrative:* \n"${formData.vision || "No custom vision note attached."}"`
    );

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    
    // Redirecting user to WhatsApp in a secure new tab
    window.open(whatsappUrl, "_blank");
  };

  return (
    <main className="bg-[#FAF6F6] text-[#2B2B2B] min-h-screen pt-28 pb-20 overflow-hidden">
      
      {/* SECTION 1: LUXURY HEADER */}
      <section className="container mx-auto px-4 md:px-6 mb-16 text-center space-y-4">
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#A86587] bg-[#A86587]/10 px-4 py-2 rounded-full inline-block">
          Secure Your Slot
        </span>
        <h1 className="text-4xl md:text-6xl font-serif font-black tracking-tight text-[#2B2B2B]">
          Initiate The <span className="text-[#A86587] italic font-normal font-sans">Curation</span>
        </h1>
        <p className="text-sm md:text-base text-[#2B2B2B]/70 max-w-xl mx-auto font-medium tracking-wide">
          Slots for premium spatial transformations are strictly seasonal and finite. Let’s map your architectural milestone.
        </p>
      </section>

      {/* SECTION 2: THE DUAL LUXURY SPLIT FRAME */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-stretch">
          
          {/* COLUMN A: COUTURE INQUIRY FORM */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-3/5 bg-white border border-[#2B2B2B]/5 p-8 md:p-12 rounded-[2.5rem] shadow-xl relative"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#EAC7D8]/20 rounded-full blur-2xl pointer-events-none" />
            
            <h2 className="text-2xl font-serif font-bold mb-8 flex items-center gap-3">
              <MessageSquare size={22} className="text-[#A86587]" />
              The Design Brief
            </h2>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-[#2B2B2B]/60">Your Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    placeholder="e.g., Ahmed Raza"
                    className="border-b border-[#2B2B2B]/10 focus:border-[#A86587] bg-transparent outline-none py-2 text-sm font-semibold text-[#2B2B2B] transition-colors placeholder:text-[#2B2B2B]/30"
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                {/* Email Address */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-[#2B2B2B]/60">Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    placeholder="e.g., ahmed@example.com"
                    className="border-b border-[#2B2B2B]/10 focus:border-[#A86587] bg-transparent outline-none py-2 text-sm font-semibold text-[#2B2B2B] transition-colors placeholder:text-[#2B2B2B]/30"
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Contact Number */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-[#2B2B2B]/60">Contact Number</label>
                  <input 
                    type="tel" 
                    required
                    value={formData.phone}
                    placeholder="e.g., +92 300 1234567"
                    className="border-b border-[#2B2B2B]/10 focus:border-[#A86587] bg-transparent outline-none py-2 text-sm font-semibold text-[#2B2B2B] transition-colors placeholder:text-[#2B2B2B]/30"
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                {/* Target Event Date */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-[#2B2B2B]/60">Target Event Date</label>
                  <input 
                    type="date" 
                    required
                    value={formData.eventDate}
                    className="border-b border-[#2B2B2B]/10 focus:border-[#A86587] bg-transparent outline-none py-2 text-sm font-semibold text-[#2B2B2B] transition-colors cursor-pointer"
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                  />
                </div>
              </div>

              {/* Dropdown for Luxury Selections */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-[#2B2B2B]/60">Exhibition Type</label>
                <select 
                  value={formData.eventType}
                  className="border-b border-[#2B2B2B]/10 focus:border-[#A86587] bg-transparent outline-none py-2 text-sm font-semibold text-[#2B2B2B] transition-colors cursor-pointer"
                  onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                >
                  <option value="Grand Wedding & Gala Curation">Grand Wedding & Gala Curation</option>
                  <option value="Couture Floral Sculpting">Couture Floral Sculpting</option>
                  <option value="Premium Corporate Spatial Branding">Premium Corporate Spatial Branding</option>
                  <option value="Intimate Luxury Private Soiree">Intimate Luxury Private Soiree</option>
                </select>
              </div>

              {/* Complex Concept Note */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-[#2B2B2B]/60">The Vision Narrative</label>
                <textarea 
                  rows={4}
                  value={formData.vision}
                  placeholder="Describe the mood, psychological impact, or rough layout concept you desire..."
                  className="border-b border-[#2B2B2B]/10 focus:border-[#A86587] bg-transparent outline-none py-2 text-sm font-semibold text-[#2B2B2B] transition-colors resize-none placeholder:text-[#2B2B2B]/30"
                  onChange={(e) => setFormData({ ...formData, vision: e.target.value })}
                />
              </div>

              {/* Luxury CTA Trigger Button */}
              <button 
                type="submit" 
                className="w-full sm:w-auto rounded-full px-8 py-4 bg-[#2B2B2B] hover:bg-[#A86587] text-white text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-lg flex items-center justify-center gap-3 cursor-pointer hover:scale-102 active:scale-98"
              >
                Transmit Design Request
                <Send size={14} />
              </button>
            </form>
          </motion.div>

          {/* COLUMN B: STUDIO ARCHITECTURE & DIRECT MATRICES */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-full lg:w-2/5 bg-[#2B2B2B] text-white p-8 md:p-12 rounded-[2.5rem] flex flex-col justify-between shadow-2xl relative overflow-hidden"
          >
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-[#A86587]/10 rounded-full blur-[80px] pointer-events-none" />

            {/* Direct Channel Text Wrap */}
            <div className="space-y-10">
              <div className="space-y-2">
                <h3 className="text-2xl font-serif font-bold text-[#EAC7D8] flex items-center gap-2">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WA" className="w-5 h-5 inline" />
                  Direct Channels
                </h3>
                <p className="text-xs text-white/50 font-medium">Bypass the digital intake queue by accessing our priority connection arrays.</p>
              </div>

              {/* Info Block Node Arrays */}
              <div className="space-y-6">
                {/* Physical Studio */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-[#EAC7D8]">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-white/40">The Design House</h4>
                    <p className="text-sm font-semibold text-white/90 leading-relaxed mt-0.5">
                      Mian Mahmood Ali Kasoori Road, Gulberg III, Lahore, Pakistan
                    </p>
                  </div>
                </div>

                {/* Priority Phone */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-[#EAC7D8]">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-white/40">Concierge Desk</h4>
                    <a 
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-white/90 mt-0.5 block hover:text-[#EAC7D8] transition-colors"
                    >
                      +92 327 8894821
                    </a>
                    <p className="text-xs text-[#A86587] font-bold tracking-wide mt-0.5">WhatsApp Premium Active</p>
                  </div>
                </div>

                {/* Direct Electronic Mail */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-[#EAC7D8]">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-white/40">Secure Mailbox</h4>
                    <a href="mailto:concierge@dcor.pk" className="text-sm font-semibold text-white/90 mt-0.5 block hover:text-[#EAC7D8] transition-colors">
                      concierge@dcor.pk
                    </a>
                  </div>
                </div>

                {/* Operational Windows */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-[#EAC7D8]">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-white/40">Consultation Hours</h4>
                    <p className="text-sm font-semibold text-white/90 mt-0.5">Tue — Sun: 02:00 PM - 10:00 PM</p>
                    <p className="text-[10px] text-white/40 italic font-medium mt-0.5">Mondays reserved for internal conceptual masterminds.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Premium Assurance Ribbon */}
            <div className="mt-12 lg:mt-0 pt-6 border-t border-white/5 text-[11px] text-white/40 font-medium leading-relaxed">
              All communications processed here are treated with absolute discretion and strict privacy.
            </div>
          </motion.div>

        </div>
      </section>

    </main>
  );
}