import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { Garden3DSection } from "@/components/sections/Garden3DSection";
import { Reveal } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore our six specialized landscaping services: Landscape Design, Garden Development, Plant Selection & Arrangement, Apartment & Gated Community Landscaping, Garden Maintenance, and Commercial Landscaping.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Tailored Landscaping Solutions for Every Green Space."
        description="Select any service below to explore deliverables, ideal spaces, maintenance approach, and frequently asked questions."
        breadcrumbs={[{ label: "Services" }]}
      />

      <ServicesSection showHeader={false} />

      <Garden3DSection />

      <ProcessSection />

      {/* Direct CTA Strip */}
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="rounded-[2rem] border border-forest/12 bg-white p-8 shadow-sm sm:p-12">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-botanical">
                  Not Sure Where to Start?
                </p>
                <h2 className="mt-2 font-serif text-3xl text-forest sm:text-4xl">
                  Combine design, installation, and routine care into one
                  cohesive plan.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  Share photos or dimensions of your space, and we&apos;ll help
                  you map out the right service mix for your budget and sunlight
                  conditions.
                </p>
              </div>
              <Link
                href="/contact"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-forest px-7 py-4 text-sm font-medium text-cream transition-colors hover:bg-forest-light"
              >
                <span>Let&apos;s Design Your Garden</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
