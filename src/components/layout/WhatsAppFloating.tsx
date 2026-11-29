"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

export function WhatsAppFloating() {
  const href = buildWhatsAppUrl(
    `Hello ${siteConfig.name}, I'd love to discuss a garden or landscaping inquiry.`
  );

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.1, duration: 0.4 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-forest px-4 py-3 text-sm font-medium text-cream shadow-[0_14px_34px_-10px_rgba(18,59,42,0.6)] transition-colors hover:bg-botanical"
    >
      <MessageCircle className="h-5 w-5 text-sage" />
      <span className="hidden sm:inline">WhatsApp</span>
    </motion.a>
  );
}
