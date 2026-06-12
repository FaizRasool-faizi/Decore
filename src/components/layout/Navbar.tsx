"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Premium Custom WhatsApp Link Construction
  const WHATSAPP_NUMBER = "923278894821";
  const CUSTOM_MESSAGE = encodeURIComponent(
    "Hello DCOR.PK, I would like to book an elite design consultation for an upcoming luxury event. Please guide me through the onboarding sequence."
  );
  const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${CUSTOM_MESSAGE}`;

  // Listen to scroll to activate premium dark state shift
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "py-2 bg-[#2B2B2B]/95 backdrop-blur-md shadow-xl border-b border-white/5" 
          : "py-4 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        
        {/* Logo Section - Dynamically switches between download.png and logo.png */}
        <Link href="/" className="flex items-center gap-2 z-50">
          <div className="relative transition-all duration-500 hover:scale-102 active:scale-98">
            <Image
              src={isScrolled ? "/media/logo.png" : "/media/download.png"}
              alt={SITE_CONFIG?.name || "DCOR.PK Logo"}
              width={180}
              height={60}
              priority
              className="object-contain h-14 md:h-16 w-auto select-none transition-all duration-500" 
            />
          </div>
        </Link>

        {/* Desktop Navigation Link Arrays */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`text-xs font-bold uppercase tracking-widest transition-colors duration-300 relative ${
                  isActive
                    ? isScrolled ? "text-[#EAC7D8]" : "text-[#A86587]"
                    : isScrolled ? "text-white/70 hover:text-white" : "text-[#2B2B2B]/70 hover:text-[#A86587]"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className={`absolute -bottom-1 left-0 right-0 h-[2px] rounded-full ${
                      isScrolled ? "bg-[#EAC7D8]" : "bg-[#A86587]"
                    }`}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Call-to-Action Premium WhatsApp Trigger */}
        <div className="hidden md:block">
          <Button 
            asChild 
            className={`rounded-full px-6 text-xs font-bold uppercase tracking-wider transition-all duration-500 ${
              isScrolled 
                ? "bg-[#A86587] hover:bg-[#C58BAA] text-white shadow-md" 
                : "bg-[#2B2B2B] hover:bg-[#A86587] text-white shadow-lg"
            }`}
          >
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer"
            >
              Book Now
            </a>
          </Button>
        </div>

        {/* Mobile Menu Action Toggle Switch */}
        <button
          className={`md:hidden z-50 p-2 transition-colors duration-500 cursor-pointer ${
            isScrolled || isMobileMenuOpen ? "text-white" : "text-[#2B2B2B]"
          }`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Navigation Dropdown Tray Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute top-full left-0 right-0 bg-[#2B2B2B] border-t border-white/5 p-5 flex flex-col gap-3 shadow-2xl md:hidden"
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                    isActive
                      ? "bg-white/10 text-[#EAC7D8]"
                      : "text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            
            {/* Mobile Dynamic Button Routing */}
            <Button 
              asChild 
              className="w-full mt-2 rounded-xl h-12 bg-[#A86587] hover:bg-[#C58BAA] text-white text-xs font-bold uppercase tracking-widest"
            >
              <a 
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center"
              >
                Book Now
              </a>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}