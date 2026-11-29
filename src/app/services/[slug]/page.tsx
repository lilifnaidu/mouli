import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Leaf,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { getServiceBySlug, servicesData } from "@/data/services";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const otherServices = servicesData.filter((s) => s.slug !== service.slug);
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.name}, I would like to inquire about your ${service.title} service.`
  );

  return (
    <>
      <PageHero
        eyebrow={`Service ${service.number}`}
        title={service.title}
        description={service.tagline}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.shortTitle },
        ]}
      />

      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Main Content */}
            <div className="space-y-12 lg:col-span-8">
              <Reveal>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-forest/12 bg-forest/5 shadow-[0_24px_60px_-24px_rgba(18,59,42,0.28)]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>

              <Reveal>
                <h2 className="font-serif text-3xl text-forest sm:text-4xl">
                  Overview &amp; Approach
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink/85 sm:text-lg">
                  {service.description}
                </p>
              </Reveal>

              {/* Deliverables */}
              <Reveal>
                <div className="rounded-3xl border border-forest/10 bg-white p-7 sm:p-9">
                  <h3 className="font-serif text-2xl text-forest">
                    What This Service Includes
                  </h3>
                  <ul className="mt-6 space-y-4">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-3.5">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-botanical" />
                        <span className="text-sm leading-relaxed text-ink/85 sm:text-base">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* Ideal Spaces & Care Philosophy */}
              <div className="grid gap-6 md:grid-cols-2">
                <Reveal>
                  <div className="h-full rounded-3xl border border-forest/10 bg-white p-7">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-botanical">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Ideal For</span>
                    </div>
                    <ul className="mt-5 space-y-3">
                      {service.idealFor.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-botanical" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                <Reveal delay={0.08}>
                  <div className="h-full rounded-3xl border border-forest/12 bg-forest p-7 text-cream">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-sage">
                      <Leaf className="h-3.5 w-3.5" />
                      <span>Long-Term Care Mindset</span>
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-cream/85 sm:text-base">
                      {service.careApproach}
                    </p>
                  </div>
                </Reveal>
              </div>

              {/* FAQs */}
              <Reveal>
                <div className="space-y-4">
                  <h3 className="font-serif text-2xl text-forest">
                    Common Questions
                  </h3>
                  <div className="space-y-4">
                    {service.faqs.map((faq) => (
                      <div
                        key={faq.question}
                        className="rounded-2xl border border-forest/10 bg-white p-6"
                      >
                        <h4 className="font-sans text-base font-semibold text-forest">
                          {faq.question}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Sticky Consultation Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                <div className="rounded-3xl border border-forest/12 bg-white p-7 shadow-[0_20px_50px_-24px_rgba(18,59,42,0.2)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-botanical">
                    Start Your Project
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-forest">
                    Interested in {service.shortTitle}?
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Request a free consultation and share photos or details of
                    your property to get practical recommendations.
                  </p>

                  <div className="mt-6 space-y-3">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="group flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-medium text-cream transition-colors hover:bg-forest-light"
                    >
                      <span>Request a Free Consultation</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-forest/20 bg-cream px-6 py-3.5 text-sm font-medium text-forest transition-colors hover:border-botanical hover:bg-sage-soft/50"
                    >
                      <MessageCircle className="h-4 w-4 text-botanical" />
                      <span>Ask on WhatsApp</span>
                    </a>
                  </div>

                  <div className="mt-7 border-t border-forest/10 pt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                      Core Focus Areas
                    </p>
                    <ul className="mt-3 space-y-2">
                      {service.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-center gap-2 text-sm text-ink/85"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-botanical" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Other Services Navigation */}
                <div className="rounded-3xl border border-forest/10 bg-white/80 p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-botanical">
                    Explore Other Services
                  </p>
                  <ul className="mt-4 space-y-2">
                    {otherServices.map((other) => (
                      <li key={other.slug}>
                        <Link
                          href={`/services/${other.slug}`}
                          className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-forest transition-colors hover:bg-cream hover:text-botanical"
                        >
                          <span>{other.title}</span>
                          <ArrowUpRight className="h-4 w-4 text-sage transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-botanical" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 border-t border-forest/10 pt-4">
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:text-forest"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>Back to All Services</span>
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
