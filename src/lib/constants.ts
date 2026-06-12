// src/lib/constants.ts

export const SITE_CONFIG = {
  name: "Decor.PK",
  tagline: "Making Every Celebration Memorable",
  description: "Premium Birthday Decorations, Customized Gifts & Customized Cakes in Lahore",
  url: "https://Decor.pk",
  location: "Lahore, Pakistan",
  contact: {
    whatsapp: "+923000000000", // Replace with actual WhatsApp number
    email: "hello@Decor.pk",
    phone: "+923000000000"
  },
  socials: {
    instagram: "https://instagram.com/Decor.pk",
    facebook: "https://facebook.com/Decor.pk"
  }
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const SERVICES = [
  {
    id: "gift-customization",
    title: "Birthday Gift Customization",
    description: "Personalized, premium gifts wrapped in luxury packaging tailored perfectly for your loved ones.",
    icon: "Gift", 
  },
  {
    id: "cake-customization",
    title: "Cake Customization",
    description: "Artisan customized cakes baked to perfection, tasting as beautiful as they look.",
    icon: "Cake",
  },
  {
    id: "birthday-decoration",
    title: "Birthday Decoration",
    description: "Complete themed setups with premium balloons and backdrops to transform your venue.",
    icon: "PartyPopper",
  },
  {
    id: "surprise-planning",
    title: "Surprise Event Planning",
    description: "End-to-end secret event coordination so you can simply show up and celebrate.",
    icon: "Sparkles",
  },
  {
    id: "room-decoration",
    title: "Room Decoration",
    description: "Intimate and romantic room transformations with soft lighting and rose petals.",
    icon: "Heart",
  },
  {
    id: "anniversary-decoration",
    title: "Anniversary Decoration",
    description: "Elegant, high-end setups designed to celebrate your most important milestones.",
    icon: "GlassWater",
  },
];

export const PACKAGES = [
  {
    id: "starter",
    name: "Starter",
    price: "Rs. 15,000",
    features: [
      "Basic Balloon Decor (2 Colors)",
      "Standard Birthday Banner",
      "1 Customized Gift Mug",
      "2-Hour Setup Time"
    ],
    isPremium: false,
  },
  {
    id: "premium",
    name: "Premium",
    price: "Rs. 35,000",
    features: [
      "Luxury Balloon Arch & Ring",
      "Custom Neon Sign Rental",
      "2-Pound Customized Cake",
      "Premium Gift Basket",
      "Professional Photography (1 hr)"
    ],
    isPremium: true, // We will use this to highlight the card with a glassmorphic glow
  },
  {
    id: "luxury",
    name: "Luxury",
    price: "Rs. 75,000",
    features: [
      "Full Venue Transformation",
      "Custom Themed Props",
      "3-Tier Designer Cake",
      "Luxury Gift Hamper",
      "Cinematic Videography",
      "Dedicated Event Coordinator"
    ],
    isPremium: false,
  }
];

export const WHY_CHOOSE_US = [
  { title: "Professional Team", description: "Expert decorators and planners." },
  { title: "Premium Quality", description: "Imported balloons and luxury props." },
  { title: "On-Time Delivery", description: "Punctuality is our priority." },
  { title: "Lahore Coverage", description: "Serving all major areas of Lahore." },
];