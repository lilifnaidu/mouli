"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";

export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border shadow-xs transition-colors ${
          light
            ? "border-sage/45 bg-forest"
            : "border-forest/20 bg-forest"
        }`}
      >
        <Image
          src="/images/logo.jpg"
          alt={`${siteConfig.name} logo`}
          fill
          sizes="40px"
          className="object-cover"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-lg font-medium tracking-tight ${
            light ? "text-white" : "text-forest"
          }`}
        >
          {siteConfig.name}
        </span>
        <span
          className={`mt-0.5 text-[10px] uppercase tracking-[0.22em] ${
            light ? "text-sage/90" : "text-botanical"
          }`}
        >
          Landscape Studio
        </span>
      </span>
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const useLightText = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass-light border-b border-forest/10 py-3 shadow-[0_10px_35px_-22px_rgba(18,59,42,0.3)]"
          : isHome
            ? "bg-gradient-to-b from-forest-deep/65 via-forest-deep/25 to-transparent py-5"
            : "glass-light border-b border-forest/10 py-3.5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-botanical rounded-full"
          aria-label={`${siteConfig.name} Home`}
        >
          <BrandMark light={useLightText} />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            if (link.href === "/services") {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      useLightText
                        ? active
                          ? "bg-white/15 text-white"
                          : "text-white/90 hover:bg-white/10 hover:text-white"
                        : active
                          ? "bg-forest/8 text-forest"
                          : "text-ink/80 hover:bg-forest/5 hover:text-forest"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </Link>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-3"
                      >
                        <div className="rounded-2xl border border-forest/12 bg-white/98 p-3 shadow-[0_24px_60px_-15px_rgba(18,59,42,0.22)] backdrop-blur-xl">
                          <div className="grid gap-1">
                            {servicesData.map((service) => (
                              <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                className="group flex items-start justify-between rounded-xl px-3.5 py-2.5 transition-colors hover:bg-cream"
                              >
                                <div>
                                  <p className="text-sm font-medium text-forest group-hover:text-botanical">
                                    {service.title}
                                  </p>
                                  <p className="mt-0.5 line-clamp-1 text-xs text-muted">
                                    {service.tagline}
                                  </p>
                                </div>
                                <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-sage transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-botanical" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  useLightText
                    ? active
                      ? "bg-white/15 text-white"
                      : "text-white/90 hover:bg-white/10 hover:text-white"
                    : active
                      ? "bg-forest/8 text-forest"
                      : "text-ink/80 hover:bg-forest/5 hover:text-forest"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact"
            className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
              useLightText
                ? "bg-cream text-forest hover:bg-white"
                : "bg-forest text-cream hover:bg-forest-light"
            }`}
          >
            <span>Let&apos;s Design Your Garden</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
            useLightText
              ? "border-white/25 bg-white/10 text-white"
              : "border-forest/15 bg-white/80 text-forest"
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100dvh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[62px] z-40 overflow-y-auto bg-cream px-6 pb-24 pt-6 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-2xl px-4 py-3.5 font-serif text-2xl transition-colors ${
                      active
                        ? "bg-forest text-cream"
                        : "text-forest hover:bg-forest/5"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 border-t border-forest/10 pt-6">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-botanical">
                Our Services
              </p>
              <div className="grid gap-2">
                {servicesData.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="flex items-center justify-between rounded-xl bg-white/75 px-4 py-3 text-sm font-medium text-forest"
                  >
                    <span>{service.title}</span>
                    <ArrowUpRight className="h-4 w-4 text-botanical" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/contact"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-4 text-sm font-medium text-cream"
              >
                <span>Request a Free Consultation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
