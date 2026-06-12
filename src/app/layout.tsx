// src/app/layout.tsx

import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SITE_CONFIG } from "@/lib/constants";

// Luxury premium typography stack
const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Birthday Decoration Lahore",
    "Cake Customization Lahore",
    "Gift Customization Lahore",
    "Event Decoration Lahore",
    "Surprise Planning Lahore",
    "Luxury Event Decorators"
  ],
  authors: [{ name: "DCOR.PK Team" }],
  creator: "DCOR.PK",
  metadataBase: new URL(SITE_CONFIG.url),
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: SITE_CONFIG.url,
    title: `${SITE_CONFIG.name} - Premium Events & Custom Gifts`,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sansFont.variable} scroll-smooth`}>
      <body className="font-sans min-h-screen flex flex-col bg-background antialiased selection:bg-primary/20 selection:text-accent">
        {/* Global Floating Glass Navbar */}
        <Navbar />
        
        {/* Dynamic Page Router Context Content */}
        <main className="flex-grow pt-[72px] md:pt-[88px]">
          {children}
        </main>
        
        {/* Global Semantic Footer */}
        <Footer />
      </body>
    </html>
  );
}