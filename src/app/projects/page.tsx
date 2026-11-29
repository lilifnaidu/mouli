import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Our Projects & Concept Showcase",
  description:
    "Explore sample landscaping transformations, before-and-after garden comparisons, apartment garden concepts, residential layouts, and botanical plant arrangements.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio & Concept Showcase"
        title="From Ordinary Spaces to Extraordinary Gardens."
        description="Browse clearly labeled sample landscape concepts and before-and-after visualizations across apartment communities, villas, plant arrangements, and ongoing care standards."
        breadcrumbs={[{ label: "Our Projects" }]}
      />

      <PortfolioSection showHeader={false} />

      <ContactSection />
    </>
  );
}
