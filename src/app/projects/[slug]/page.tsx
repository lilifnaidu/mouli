import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Info,
  Leaf,
  MapPin,
} from "lucide-react";
import { getProjectBySlug, projectsData } from "@/data/projects";
import { PageHero } from "@/components/layout/PageHero";
import { BeforeAfterSlider } from "@/components/sections/BeforeAfterSlider";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Concept Not Found" };
  }
  return {
    title: `${project.title} (Sample Concept)`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = projectsData
    .filter((item) => item.slug !== project.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`${project.category} • ${project.sampleLabel}`}
        title={project.title}
        description={project.shortDescription}
        breadcrumbs={[
          { label: "Our Projects", href: "/projects" },
          { label: project.title },
        ]}
      />

      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Honest Sample Concept Banner */}
          <Reveal className="mb-10">
            <div className="flex items-start gap-3 rounded-2xl border border-earth/25 bg-white px-5 py-4 text-sm text-ink/85">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-earth" />
              <p className="leading-relaxed">
                <strong className="text-forest">Sample Design Visual:</strong>{" "}
                This entry is a clearly identified conceptual showcase created
                to illustrate spatial planning, plant selection, and garden
                transformation possibilities—not presented as a past client
                commission.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Visual & Details */}
            <div className="space-y-10 lg:col-span-8">
              <Reveal>
                {project.beforeImage && project.afterImage ? (
                  <BeforeAfterSlider
                    beforeSrc={project.beforeImage}
                    beforeAlt={project.beforeAlt ?? "Before transformation sample"}
                    afterSrc={project.afterImage}
                    afterAlt={project.afterAlt ?? project.imageAlt}
                    caption="Drag the comparison handle to explore the before-and-after sample garden concept."
                  />
                ) : (
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-forest/12 shadow-[0_24px_60px_-24px_rgba(18,59,42,0.28)]">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-cover"
                    />
                  </div>
                )}
              </Reveal>

              <Reveal>
                <h2 className="font-serif text-3xl text-forest">
                  Concept Overview
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink/85 sm:text-lg">
                  {project.overview}
                </p>
              </Reveal>

              <div className="grid gap-6 md:grid-cols-2">
                <Reveal>
                  <div className="h-full rounded-3xl border border-forest/10 bg-white p-7">
                    <h3 className="font-serif text-2xl text-forest">
                      Spatial Focus Areas
                    </h3>
                    <ul className="mt-5 space-y-3.5">
                      {project.focusAreas.map((area) => (
                        <li key={area} className="flex items-start gap-3 text-sm leading-relaxed text-ink/85">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-botanical" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                <Reveal delay={0.08}>
                  <div className="h-full rounded-3xl border border-forest/10 bg-white p-7">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-botanical">
                      <Leaf className="h-3.5 w-3.5" />
                      <span>Suggested Botanical Palette</span>
                    </div>
                    <ul className="mt-5 space-y-3.5">
                      {project.plantPalette.map((plant) => (
                        <li
                          key={plant}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ink/85"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-botanical" />
                          <span>{plant}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>

              <Reveal>
                <div className="rounded-3xl border border-forest/12 bg-forest p-7 text-cream sm:p-8">
                  <h3 className="font-serif text-2xl text-white">
                    Practical Planning Notes
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {project.designNotes.map((note) => (
                      <li
                        key={note}
                        className="flex items-start gap-3 text-sm leading-relaxed text-cream/85"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                <div className="rounded-3xl border border-forest/10 bg-white p-7 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-botanical">
                    Concept Profile
                  </p>

                  <dl className="mt-5 space-y-4 text-sm">
                    <div className="border-b border-forest/10 pb-3">
                      <dt className="text-xs uppercase tracking-wider text-muted">
                        Category
                      </dt>
                      <dd className="mt-1 font-medium text-forest">
                        {project.category}
                      </dd>
                    </div>
                    <div className="border-b border-forest/10 pb-3">
                      <dt className="text-xs uppercase tracking-wider text-muted">
                        Space Application
                      </dt>
                      <dd className="mt-1 flex items-center gap-1.5 font-medium text-forest">
                        <MapPin className="h-3.5 w-3.5 text-botanical" />
                        <span>{project.spaceType}</span>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-muted">
                        Visual Classification
                      </dt>
                      <dd className="mt-1 font-medium text-earth">
                        {project.sampleLabel}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7">
                    <Link
                      href={`/contact?service=${encodeURIComponent(
                        project.category === "Apartment Gardens"
                          ? "Apartment & Gated Community Landscaping"
                          : project.category === "Residential Gardens"
                            ? "Garden Development"
                            : project.category === "Plant Arrangements"
                              ? "Plant Selection & Arrangement"
                              : project.category
                      )}`}
                      className="group flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-medium text-cream transition-colors hover:bg-forest-light"
                    >
                      <span>Create a Similar Garden</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>

                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:text-botanical"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to All Showcase Concepts</span>
                </Link>
              </div>
            </aside>
          </div>

          {/* Related Concepts */}
          <div className="mt-20 border-t border-forest/12 pt-16">
            <h2 className="font-serif text-3xl text-forest">
              More Sample Concepts
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {relatedProjects.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="group overflow-hidden rounded-3xl border border-forest/10 bg-white transition-shadow hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-medium text-botanical">
                      {item.category}
                    </p>
                    <h3 className="mt-1 font-serif text-xl text-forest group-hover:text-botanical">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
