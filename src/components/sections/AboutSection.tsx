import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Sprout } from "lucide-react";
import {
  Reveal,
  SectionHeading,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

const practicalPillars = [
  {
    title: "Practical landscaping experience",
    description:
      "Grounded in real day-to-day supervision of residential community grounds, walkways, and shared lawns.",
  },
  {
    title: "Plant selection and placement",
    description:
      "Matching foliage to sunlight, airflow, and space proportions so plants flourish rather than struggle.",
  },
  {
    title: "Garden development",
    description:
      "Structuring soil beds, lawns, borders, and layered greenery from bare earth to welcoming outdoor rooms.",
  },
  {
    title: "Apartment and community garden management",
    description:
      "Understanding resident movement, entrance sightlines, and practical long-term upkeep for shared properties.",
  },
  {
    title: "Maintenance and greenery planning",
    description:
      "Designing layouts that look refined today and stay healthy, neat, and manageable across every season.",
  },
];

export function AboutSection({ compact = false }: { compact?: boolean }) {
  return (
    <section id="about" className="relative bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Dual Image Collage */}
          <Reveal className="relative lg:col-span-6">
            <div className="relative grid grid-cols-12 gap-4 sm:gap-5">
              <div className="col-span-8 overflow-hidden rounded-3xl border border-forest/10 bg-forest/5 shadow-[0_24px_60px_-24px_rgba(18,59,42,0.28)]">
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src="/images/about-walkway.jpg"
                    alt="Peaceful landscaped stone walkway lined with ornamental palms, trimmed hedges, and dappled golden sunlight"
                    fill
                    sizes="(max-width: 1024px) 70vw, 35vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>

              <div className="col-span-4 flex flex-col justify-between gap-4 pt-8 sm:pt-12">
                <div className="rounded-2xl border border-forest/12 bg-forest p-4 text-cream shadow-lg sm:p-5">
                  <Sprout className="h-5 w-5 text-sage" />
                  <p className="mt-3 font-serif text-base leading-snug sm:text-lg">
                    Rooted in real on-ground care.
                  </p>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-cream/75">
                    Hands-on community supervision turned into a dedicated
                    landscaping craft.
                  </p>
                </div>

                <div className="overflow-hidden rounded-3xl border border-forest/10 bg-forest/5 shadow-[0_20px_50px_-20px_rgba(18,59,42,0.24)]">
                  <div className="relative aspect-[3/4] w-full">
                    <Image
                      src="/images/about-botanical.jpg"
                      alt="Close-up botanical composition of elephant ear leaves, ferns, sage, and moss beside warm cream limestone"
                      fill
                      sizes="(max-width: 1024px) 35vw, 18vw"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Editorial Narrative */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="About Us"
              title="More Than Gardening. We Create Experiences."
            />

            <Reveal delay={0.1}>
              <p className="mt-6 text-base leading-relaxed text-ink/85 sm:text-lg">
                Our journey comes from 12+ years of hands-on experience managing
                and maintaining green spaces in gated communities and apartment
                complexes. From selecting the right plants to arranging
                beautiful garden layouts, we understand what it takes to create
                outdoor environments that remain attractive, healthy, and
                welcoming.
              </p>
              <blockquote className="mt-5 rounded-2xl border border-botanical/20 border-l-4 border-l-botanical bg-white/80 p-4 shadow-xs">
                <p className="font-serif text-base italic leading-relaxed text-forest sm:text-lg">
                  &ldquo;Outside, the same work is often overpriced. Our
                  specialty is delivering everything honestly on budget — backed
                  by 12 years of experience — and leaving our mark on every
                  garden we touch.&rdquo;
                </p>
                <footer className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-botanical">
                  <span className="uppercase tracking-widest">
                    — Mouli, Founder
                  </span>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 font-semibold text-forest underline decoration-botanical/40 underline-offset-4 hover:text-botanical"
                  >
                    <span>Get an on-budget quote</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </footer>
              </blockquote>
            </Reveal>

            <StaggerContainer className="mt-8 space-y-4">
              {practicalPillars.map((pillar) => (
                <StaggerItem key={pillar.title}>
                  <div className="flex items-start gap-3.5 rounded-2xl border border-forest/8 bg-white/75 p-4 transition-colors hover:border-botanical/30 hover:bg-white">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-botanical" />
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-forest sm:text-base">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            {!compact && (
              <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-medium text-cream transition-colors hover:bg-forest-light"
                >
                  <span>Read Our Full Story</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-forest/20 px-6 py-3.5 text-sm font-medium text-forest transition-colors hover:border-forest hover:bg-forest/5"
                >
                  <span>Schedule a Site Walkthrough</span>
                </Link>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
