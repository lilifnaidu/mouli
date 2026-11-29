"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass, Layers, Sprout, Sun } from "lucide-react";
import { SectionHeading } from "@/components/ui/MotionPrimitives";

const steps = [
  {
    step: "Step 01",
    title: "Understand Your Space",
    description:
      "We visit and evaluate the available area, sunlight patterns, soil condition, resident movement, and your functional and visual preferences.",
    icon: Compass,
  },
  {
    step: "Step 02",
    title: "Plan & Design",
    description:
      "We select suitable indoor and outdoor plants matched to your light and space, and map out a balanced, practical garden layout.",
    icon: Layers,
  },
  {
    step: "Step 03",
    title: "Transform",
    description:
      "We prepare planting beds, install healthy greenery, establish lawns, and arrange every botanical detail cleanly on site.",
    icon: Sprout,
  },
  {
    step: "Step 04",
    title: "Maintain",
    description:
      "Through steady pruning, lawn upkeep, soil care, and thoughtful attention, we keep your garden vibrant, tidy, and welcoming.",
    icon: Sun,
  },
];

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-white py-24 sm:py-32"
    >
      <div className="architectural-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Process"
          title="A Calm, Disciplined Path From Vision to Thriving Greenery."
          description="Every garden—from a private home veranda to an expansive residential community—follows four clear, hands-on stages."
          align="center"
        />

        <div className="relative mt-16">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 right-10 top-11 hidden h-px bg-gradient-to-r from-sage/40 via-botanical/50 to-sage/40 lg:block"
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative flex flex-col rounded-3xl border border-forest/10 bg-cream/80 p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-botanical/40 hover:bg-white hover:shadow-[0_22px_50px_-24px_rgba(18,59,42,0.22)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-cream shadow-sm transition-colors group-hover:bg-botanical">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-earth">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="mt-7 font-serif text-2xl text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
