"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Compass, Sparkles } from "lucide-react";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.72], [0, 48]);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-forest-deep text-white"
    >
      {/* Parallax Cinematic Background */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src="/images/hero-garden.jpg"
          alt="Luxury modern apartment garden with manicured green lawns, stone pathways, tropical foliage, timber seating, and warm landscape lighting"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Layered cinematic dark forest vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/88 via-forest-deep/58 to-forest-deep/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-transparent to-forest-deep/45" />
      </motion.div>

      {/* Subtle Animated Botanical Accents */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        fill="none"
        className="pointer-events-none absolute right-[6%] top-[18%] hidden h-48 w-48 text-sage/20 lg:block"
        animate={{ rotate: [0, 3.5, 0], y: [0, -10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M110 205C110 130 148 64 205 24C144 38 92 78 65 140C48 102 28 84 12 76C22 126 56 170 110 205Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M110 205C120 146 150 94 190 42"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
      </motion.svg>

      {/* Main Content */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-24 pt-32 sm:px-8 lg:pt-36"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-sage backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-sage" />
            <span>Architectural Landscaping &amp; Garden Design</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl leading-[1.06] font-medium tracking-tight text-white sm:text-6xl lg:text-[68px]"
          >
            Transforming Spaces Into{" "}
            <span className="italic text-sage">Living Landscapes.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-cream/88 sm:text-lg lg:text-xl"
          >
            Thoughtfully designed gardens, beautifully maintained green spaces,
            and sustainable landscaping solutions for communities, homes, and
            commercial spaces.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="#services"
              className="group inline-flex items-center gap-2.5 rounded-full bg-cream px-7 py-4 text-sm font-medium text-forest shadow-[0_14px_34px_-12px_rgba(0,0,0,0.45)] transition-all duration-300 hover:bg-white"
            >
              <span>Explore Our Services</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-7 py-4 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-sage hover:bg-white/18"
            >
              <span>Let&apos;s Design Your Garden</span>
              <ArrowUpRight className="h-4 w-4 text-sage transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </motion.div>

          {/* Grounded Practice Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14 grid max-w-2xl grid-cols-1 gap-4 border-t border-white/15 pt-7 sm:grid-cols-3"
          >
            {[
              {
                label: "Communities & Apartments",
                detail: "Common areas, walkways & entrances",
              },
              {
                label: "Residential & Villas",
                detail: "Bespoke lawns & layered plant design",
              },
              {
                label: "3D Garden Explorer",
                detail: "Interactive spatial garden preview",
              },
            ].map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sage">
                  {item.label}
                </p>
                <p className="text-xs leading-relaxed text-cream/75">
                  {item.detail}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Floating Quick Jump to 3D Studio on Desktop */}
        <motion.a
          href="#garden-3d"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="glass-dark group mt-10 hidden items-center gap-3.5 rounded-2xl border border-white/15 px-5 py-3.5 text-left transition-all hover:border-sage/50 lg:absolute lg:bottom-24 lg:right-8 lg:mt-0 lg:flex"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-botanical/35 text-sage transition-transform group-hover:scale-105">
            <Compass className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sage">
              Interactive 3D View
            </p>
            <p className="text-sm font-medium text-white">
              Explore the Living Courtyard
            </p>
          </div>
          <ArrowUpRight className="ml-1 h-4 w-4 text-sage transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </motion.a>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About Us"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-cream/75 transition-colors hover:text-white"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25"
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
