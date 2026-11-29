import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandMark } from "@/components/layout/Navbar";
import { buildWhatsAppUrl, navLinks, siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${siteConfig.name}, I would like to discuss landscaping or garden design for my space.`
  );

  return (
    <footer className="relative overflow-hidden bg-forest text-cream">
      {/* Subtle botanical glow */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-botanical/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-sage/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-20 sm:px-8">
        {/* Top CTA strip */}
        <div className="mb-16 flex flex-col items-start justify-between gap-8 border-b border-white/12 pb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-sage">
              Living Architecture &amp; Botanical Care
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-white sm:text-4xl">
              Ready to reimagine your community, villa, or commercial green
              space?
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-medium text-forest transition-colors hover:bg-white"
            >
              <span>Request a Free Consultation</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4 text-sage" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>

        {/* Main 4-column grid */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <BrandMark light />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/75">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center gap-2 rounded-full border border-white/18 px-3.5 py-2 text-xs font-medium text-cream/90 transition-colors hover:border-sage hover:bg-white/10"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram</span>
              </a>
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex items-center gap-2 rounded-full border border-white/18 px-3.5 py-2 text-xs font-medium text-cream/90 transition-colors hover:border-sage hover:bg-white/10"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                <span>Facebook</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex items-center gap-2 rounded-full border border-white/18 px-3.5 py-2 text-xs font-medium text-cream/90 transition-colors hover:border-sage hover:bg-white/10"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-sage">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#garden-3d"
                  className="text-cream/80 transition-colors hover:text-white"
                >
                  3D Garden Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-sage">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {servicesData.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-cream/80 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-sage">
              Contact Details
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-cream/80">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <a
                  href={siteConfig.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
            {siteConfig.isPlaceholderContact && (
              <p className="mt-4 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-[11px] leading-relaxed text-sage/90">
                Contact details &amp; WhatsApp number are configurable
                placeholders in <code className="text-white">src/config/site.ts</code>.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Developer Credit */}
        <div className="mt-16 flex flex-col items-center justify-center gap-4 border-t border-white/12 pt-8 text-center text-xs text-cream/60">
          <p>
            &copy; {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <a
            href="https://www.instagram.com/software_brathukullu/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-300/10 px-4 py-1.5 text-amber-100/90 shadow-sm transition-all hover:border-amber-200/70 hover:bg-amber-300/20 hover:text-white"
          >
            <span>
              This website was developed by{" "}
              <span className="font-semibold tracking-wide text-amber-300 underline decoration-amber-300/50 underline-offset-4 transition-colors group-hover:text-amber-200 group-hover:decoration-amber-200">
                software_brathukullu
              </span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-amber-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-200" />
          </a>
        </div>
      </div>
    </footer>
  );
}
