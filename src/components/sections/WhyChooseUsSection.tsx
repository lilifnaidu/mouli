import React from "react";
import {
  Building2,
  Eye,
  LayoutGrid,
  Leaf,
  Maximize2,
  ShieldCheck,
} from "lucide-react";
import {
  SectionHeading,
  StaggerContainer,
  StaggerItem,
  TiltCard,
} from "@/components/ui/MotionPrimitives";

const reasons = [
  {
    icon: Building2,
    title: "Practical community landscaping experience",
    description:
      "Built on direct on-ground supervision of apartment complexes and gated communities—understanding walkways, entrances, and shared green space dynamics.",
  },
  {
    icon: Leaf,
    title: "Thoughtful plant selection",
    description:
      "Every species is chosen for real sunlight, shade, and soil conditions so greenery stays healthy rather than requiring constant replacement.",
  },
  {
    icon: Maximize2,
    title: "Space-efficient garden planning",
    description:
      "Whether framing a compact residential balcony or an expansive apartment promenade, we make every square foot purposeful and balanced.",
  },
  {
    icon: Eye,
    title: "Attention to detail",
    description:
      "Clean bed edges, balanced heights, neat pruning lines, and tidy pathways ensure the finished landscape feels intentional and well-kept.",
  },
  {
    icon: LayoutGrid,
    title: "Beautiful and functional garden layouts",
    description:
      "We pair refined visual aesthetics with smooth foot-traffic flow, comfortable seating pockets, and practical access for daily use.",
  },
  {
    icon: ShieldCheck,
    title: "Maintenance-focused approach",
    description:
      "We design with tomorrow in mind—selecting durable layouts and plant groupings that remain vibrant and manageable over the long run.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="relative bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Experience That Understands Green Spaces."
          description="Practical horticultural judgment and real community ground experience—focused on gardens that genuinely thrive."
          align="center"
        />

        <StaggerContainer className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <TiltCard
                  maxTilt={4}
                  className="flex h-full flex-col rounded-3xl border border-forest/10 bg-white p-7 transition-colors hover:border-botanical/35"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cream text-forest">
                    <Icon className="h-5 w-5 text-botanical" />
                  </span>
                  <h3 className="mt-6 font-serif text-xl leading-snug text-forest sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
