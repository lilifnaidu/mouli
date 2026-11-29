export const siteConfig = {
  /**
   * EDITABLE BUSINESS DETAILS
   * Update the values below with your official business brand, phone number,
   * WhatsApp number, email address, service area, and social media profiles.
   */
  name: "Mouli and Co",
  legalName: "Mouli and Co Landscaping & Garden Design",
  tagline: "Transforming Spaces Into Living Landscapes.",
  description:
    "Thoughtfully designed gardens, beautifully maintained green spaces, and sustainable landscaping solutions for residential communities, apartments, villas, and commercial spaces.",

  /**
   * WhatsApp business number in international format without '+' or spaces.
   * Example for India: "919876543210"
   * Replace this placeholder with the owner's actual WhatsApp number before launch.
   */
  whatsappNumber: "918897399259",
  whatsappDisplay: "+91 88973 99259",

  phoneDisplay: "+91 88973 99259",
  phoneHref: "tel:+918897399259",
  smsHref: "sms:+918897399259",

  email: "hello@mouliandco.example",
  address: "Hyderabad, Telangana & Andhra Pradesh — Serving Residential & Commercial Areas",
  serviceRegion: "Gated Communities, Apartments, Villas & Commercial Campuses",
  hours: "Monday – Saturday, 8:00 AM – 6:30 PM",

  /**
   * Placeholder contact notice flag.
   * Set to false once real phone, WhatsApp, email, and address are configured.
   */
  isPlaceholderContact: false,

  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = siteConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildSmsUrl(message: string): string {
  const cleanNumber = siteConfig.whatsappNumber.replace(/\D/g, "");
  return `sms:+${cleanNumber}?body=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Our Projects" },
  { href: "/contact", label: "Contact Us" },
] as const;
