"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Info, Sparkles } from "lucide-react";
import {
  projectCategories,
  projectsData,
  type ProjectCategory,
} from "@/data/projects";
import { BeforeAfterSlider } from "@/components/sections/BeforeAfterSlider";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

const transformationStudies = [
  {
    id: "courtyard",
    title: "Apartment Courtyard Concept",
    subtitle:
      "Drag to compare an unlandscaped bare residential courtyard against a lush travertine-and-tropical community garden concept.",
    beforeSrc: "/images/courtyard-before.jpg",
    beforeAlt:
      "Sample before visual of an unlandscaped apartment courtyard with bare earth and concrete planters",
    afterSrc: "/images/hero-garden.jpg",
    afterAlt:
      "Sample after concept of a vibrant landscaped apartment courtyard garden with stone walkways and warm lighting",
  },
  {
    id: "terrace",
    title: "Modern Residential Terrace Concept",
    subtitle:
      "Compare bare residential ground against geometric limestone stepping stones, emerald turf, and tiered architectural planters.",
    beforeSrc: "/images/courtyard-before.jpg",
    beforeAlt: "Sample before visual of bare compacted residential ground",
    afterSrc: "/images/service-landscape-design.jpg",
    afterAlt:
      "Sample after concept of modern architectural stepping stones, manicured turf, and tiered planters",
  },
];

export function PortfolioSection({
  showHeader = true,
}: {
  showHeader?: boolean;
}) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [activeStudyId, setActiveStudyId] = useState<string>(
    transformationStudies[0].id
  );

  const activeStudy =
    transformationStudies.find((s) => s.id === activeStudyId) ??
    transformationStudies[0];

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projectsData;
    return projectsData.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="relative bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {showHeader && (
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Garden Transformations & Showcase"
              title="From Ordinary Spaces to Extraordinary Gardens."
              description="Explore visual landscape concepts across apartment courtyards, private villas, botanical arrangements, and precision garden upkeep."
            />
            <Link
              href="/projects"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-forest/20 bg-white px-5 py-3 text-sm font-medium text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream"
            >
              <span>Explore Full Showcase</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        )}

        {/* Transparent Sample Notice */}
        <Reveal className="mt-8">
          <div className="flex items-start gap-3 rounded-2xl border border-earth/25 bg-white/80 px-5 py-4 text-sm text-ink/85">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-earth" />
            <p className="leading-relaxed">
              <span className="font-semibold text-forest">
                Concept Visuals Notice:
              </span>{" "}
              The transformations and showcase galleries below are clearly
              marked sample design visuals created to demonstrate layout styles,
              plant pairings, and finish quality until actual client project
              photographs are published.
            </p>
          </div>
        </Reveal>

        {/* Interactive Before & After Comparison Feature */}
        <Reveal className="mt-12 rounded-[2rem] border border-forest/10 bg-white p-6 shadow-[0_24px_60px_-28px_rgba(18,59,42,0.2)] sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-cream px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-botanical">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Before &amp; After Preview</span>
              </div>
              <h3 className="mt-4 font-serif text-2xl leading-tight text-forest sm:text-3xl">
                Slide to See the Transformation
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {activeStudy.subtitle}
              </p>

              <div className="mt-6 flex flex-col gap-2.5">
                {transformationStudies.map((study) => {
                  const selected = study.id === activeStudy.id;
                  return (
                    <button
                      key={study.id}
                      type="button"
                      onClick={() => setActiveStudyId(study.id)}
                      className={`rounded-2xl border px-4 py-3.5 text-left transition-all ${
                        selected
                          ? "border-forest bg-forest text-cream shadow-md"
                          : "border-forest/12 bg-cream/60 text-forest hover:border-botanical/40 hover:bg-cream"
                      }`}
                    >
                      <span className="block text-xs uppercase tracking-[0.16em] opacity-75">
                        Sample Concept Pair
                      </span>
                      <span className="mt-0.5 block font-serif text-base">
                        {study.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-8">
              <BeforeAfterSlider
                beforeSrc={activeStudy.beforeSrc}
                beforeAlt={activeStudy.beforeAlt}
                afterSrc={activeStudy.afterSrc}
                afterAlt={activeStudy.afterAlt}
                caption="Drag the center handle left or right (or use keyboard arrow keys) to compare the unlandscaped sample state with the finished botanical concept."
              />
            </div>
          </div>
        </Reveal>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-14 flex flex-wrap items-center gap-2.5"
        >
          {projectCategories.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                  active
                    ? "bg-forest text-cream shadow-sm"
                    : "border border-forest/15 bg-white text-forest/80 hover:border-botanical hover:text-forest"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Gallery Grid */}
        <motion.div
          layout
          className="mt-9 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-forest/10 bg-white shadow-[0_14px_40px_-24px_rgba(18,59,42,0.22)] transition-shadow hover:shadow-[0_24px_55px_-22px_rgba(18,59,42,0.3)]"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="flex h-full flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-forest/10">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/65 via-transparent to-transparent" />
                    <div className="absolute left-4 right-4 top-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-cream/92 px-3 py-1 text-[11px] font-medium text-forest backdrop-blur-md">
                        {project.category}
                      </span>
                      <span className="rounded-full bg-forest-deep/75 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-sage backdrop-blur-md">
                        Sample Concept
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-serif text-2xl leading-snug text-forest transition-colors group-hover:text-botanical">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {project.shortDescription}
                    </p>
                    <div className="mt-auto flex items-center justify-between border-t border-forest/10 pt-5 text-sm font-medium text-forest group-hover:text-botanical">
                      <span>View Project Concept</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
