"use client";

import { motion } from "framer-motion";

export function PromoBanner() {
  // Premium WhatsApp Configuration for Surprise Lead Capturing
  const WHATSAPP_NUMBER = "923278894821";
  const CUSTOM_MESSAGE = encodeURIComponent(
    "Hello DCOR.PK, I am planning a secret surprise celebration and would love to configure your premium decor, customized cake, and bespoke gifts package. Please check slot availability!"
  );
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${CUSTOM_MESSAGE}`;

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#A86587] via-[#C58BAA] to-[#EAC7D8] p-8 md:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Decorative Vector Orb Blur Accents inside the banner */}
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/20 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-[#2B2B2B]/10 rounded-full blur-2xl pointer-events-none" />

          {/* Left Textual Context Wrapper */}
          <div className="flex flex-col gap-3 max-w-xl text-center md:text-left relative z-10">
            <span className="text-white/90 text-xs font-bold uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full self-center md:self-start w-fit backdrop-blur-xs">
              ✨ Limited Availability Setup slots
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Planning a Secret Birthday or Anniversary Surprise?
            </h2>
            <p className="text-white/80 text-sm sm:text-base font-medium max-w-md">
              Let our design specialists handle the decor, customized tier cakes, and bespoke gifts flawlessly. 
            </p>
          </div>

          {/* Right Direct CTA Button Trigger */}
          <div className="relative z-10 shrink-0 w-full md:w-auto">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 w-full md:w-auto px-8 h-14 bg-white hover:bg-[#FFF8FB] text-[#A86587] font-bold text-base rounded-full shadow-lg transition-colors cursor-pointer"
            >
              {/* Native Custom WhatsApp SVG for crisp cross-device rendering */}
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397 0 11.966 0c3.184.001 6.177 1.24 8.43 3.496 2.253 2.256 3.491 5.252 3.491 8.442 0 6.561-5.337 11.91-11.907 11.91-2.001-.001-3.97-.504-5.717-1.464L0 24zm6.582-3.46c1.644.976 3.51 1.49 5.415 1.491 5.473 0 9.927-4.462 9.929-9.94.002-2.654-1.03-5.15-2.906-7.03C17.146 3.181 14.655 2.14 12.001 2.14c-5.479 0-9.933 4.463-9.935 9.942-.001 1.914.501 3.784 1.457 5.415l-.997 3.642 3.731-.979zm11.304-6.858c-.305-.153-1.805-.891-2.084-.992-.279-.101-.482-.153-.684.153-.203.306-.787.992-.965 1.196-.177.204-.355.229-.66.076-.304-.153-1.287-.475-2.451-1.514-.906-.809-1.517-1.809-1.695-2.115-.178-.306-.019-.471.134-.623.137-.137.305-.356.457-.534.153-.178.204-.306.305-.51.101-.204.051-.382-.025-.535-.076-.153-.684-1.651-.938-2.261-.247-.594-.499-.514-.684-.523-.177-.008-.38-.01-.583-.01-.203 0-.534.076-.813.382-.279.306-1.066 1.044-1.066 2.547s1.091 2.954 1.243 3.158c.152.204 2.147 3.279 5.202 4.6c.726.313 1.293.501 1.734.641.73.232 1.394.199 1.919.121.585-.087 1.805-.738 2.059-1.452.254-.715.254-1.326.178-1.452-.076-.127-.279-.203-.584-.356z" />
              </svg>
              Chat With Our Stylist
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}