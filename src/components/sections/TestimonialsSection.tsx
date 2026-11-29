import React from "react";
import { Info, Quote } from "lucide-react";
import { testimonialsData } from "@/data/testimonials";
import {
  Reveal,
  SectionHeading,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Client Reflections"
            title="Built for Trust Across Communities & Residences."
            description="Structured to showcase real feedback from apartment associations, villa owners, and commercial property managers as reviews are collected."
          />

          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-earth/25 bg-cream px-4 py-2 text-xs text-ink/80">
              <Info className="h-3.5 w-3.5 text-earth" />
              <span>
                Development placeholders — replace in{" "}
                <code className="font-mono text-forest">
                  src/data/testimonials.ts
                </code>
              </span>
            </div>
          </Reveal>
        </div>

        <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonialsData.map((item) => (
            <StaggerItem key={item.id}>
              <article className="flex h-full flex-col justify-between rounded-3xl border border-forest/10 bg-cream/70 p-7 transition-colors hover:border-botanical/30 hover:bg-cream">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest/8 text-botanical">
                      <Quote className="h-4 w-4" />
                    </span>
                    <span className="rounded-full border border-earth/25 bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-earth">
                      Placeholder Review
                    </span>
                  </div>

                  <p className="mt-6 font-serif text-lg leading-relaxed text-forest/95">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-7 border-t border-forest/10 pt-4">
                  <p className="text-sm font-semibold text-forest">
                    {item.role}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    {item.propertyType}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
