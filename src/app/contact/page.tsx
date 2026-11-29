import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Request a free garden design, landscaping, or apartment community maintenance consultation. Connect directly via our inquiry form or WhatsApp.",
};

interface ContactPageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { service } = await searchParams;

  return (
    <>
      <PageHero
        eyebrow="Start the Conversation"
        title="Let's Bring Your Garden to Life."
        description="Whether you manage a gated community, own a villa, or want to refresh a commercial outdoor space, share your goals below for a practical consultation."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <ContactSection defaultService={service ?? ""} compactHeader />
    </>
  );
}
