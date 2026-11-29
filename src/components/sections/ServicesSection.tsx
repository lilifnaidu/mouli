import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { servicesData } from "@/data/services";
import {
  SectionHeading,
  StaggerContainer,
  StaggerItem,
  TiltCard,
} from "@/components/ui/MotionPrimitives";

export function ServicesSection({
  showHeader = true,
}: {
  showHeader?: boolean;
}) {
  return (
    <section
      id="services"
      className="relative bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {showHeader && (
          <div className="mb-14 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Our Services"
              title="Comprehensive Landscaping, Grounded in Botanical Precision."
              description="From conceptual garden layouts to dedicated apartment community upkeep, each service is tailored to create healthy, lasting outdoor spaces."
            />
            <Link
              href="/services"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-forest/20 bg-cream px-5 py-3 text-sm font-medium text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream"
            >
              <span>View All Services</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        )}

        <StaggerContainer className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service) => (
            <StaggerItem key={service.slug}>
              <TiltCard className="group flex h-full flex-col overflow-hidden rounded-3xl border border-forest/10 bg-cream/65 transition-colors hover:border-botanical/35 hover:bg-cream">
                <Link
                  href={`/services/${service.slug}`}
                  className="flex h-full flex-col"
                >
                  {/* Image Header */}
                  <div className="relative aspect-[16/11] w-full overflow-hidden bg-forest/10">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-107"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/55 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-cream/92 px-3 py-1 font-mono text-xs font-medium tracking-wider text-forest backdrop-blur-md">
                      {service.number}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="font-serif text-2xl leading-snug text-forest transition-colors group-hover:text-botanical">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-forest/10 pt-5">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm text-ink/85"
                        >
                          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-botanical/15 text-botanical">
                            <Check className="h-2.5 w-2.5" strokeWidth={3} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6">
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-forest transition-colors group-hover:text-botanical">
                        <span>Explore Service Details</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
