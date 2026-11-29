import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Compass,
  Leaf,
  ShieldCheck,
  Trees,
  BookOpen,
  Heart,
  Sprout,
  Users,
  MapPin,
  Star,
} from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { MouliAvatarSection } from "@/components/sections/MouliAvatarSection";
import { Reveal } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Mouli — Founder & Principal Designer",
  description:
    "Meet Mouli, the founder and principal landscape designer behind Mouli and Co — with over a decade of hands-on experience creating vibrant, resident-centric green spaces across South India.",
};

/* ── Guiding principles ─────────────────────────────────────── */
const guidingPrinciples = [
  {
    icon: Leaf,
    title: "Right Plant, Right Micro-Climate",
    description:
      "Every corner of a property receives different sun, wind, and moisture. We observe those real conditions first so plants thrive naturally with balanced care.",
  },
  {
    icon: Compass,
    title: "Designed Around Human Movement",
    description:
      "Great gardens welcome people in. We organize walkways, entrances, and seating edges so greenery enhances daily community and family routines.",
  },
  {
    icon: Trees,
    title: "Layered Botanical Depth",
    description:
      "Instead of flat or crowded beds, we layer groundcovers, mid-tier textures, evergreen structure, and shade canopies for year-round visual calm.",
  },
  {
    icon: ShieldCheck,
    title: "Built for Practical Upkeep",
    description:
      "Hands-on maintenance supervision taught us what endures. We design layouts that stay crisp, healthy, and manageable without excessive upkeep burdens.",
  },
];

/* ── Expertise areas ────────────────────────────────────────── */
const expertise = [
  {
    icon: Sprout,
    label: "Plant Curation",
    desc: "Deep knowledge of tropical, native, and ornamental plant species suited to South Indian micro-climates and seasonal variation.",
  },
  {
    icon: Users,
    label: "Community Garden Management",
    desc: "Coordinating maintenance teams, resident committees, and vendors to keep shared green spaces consistently pristine.",
  },
  {
    icon: Compass,
    label: "Spatial Design",
    desc: "Translating site surveys into layered planting plans that balance aesthetics, shade, drainage, and foot traffic patterns.",
  },
  {
    icon: BookOpen,
    label: "Horticultural Knowledge",
    desc: "Practical training in soil science, composting, pest-integrated management, and irrigation design for tropical gardens.",
  },
  {
    icon: MapPin,
    label: "Site Supervision",
    desc: "On-ground project supervision across 20+ residential communities — from initial layout marking to handover inspection.",
  },
  {
    icon: Heart,
    label: "Resident-First Philosophy",
    desc: "Every green space is designed around how residents actually live, move, and gather — not just how it looks in a plan.",
  },
];

/* ── Career timeline ────────────────────────────────────────── */
const timeline = [
  {
    year: "2012",
    title: "First Steps on the Ground",
    desc: "Started as a junior garden supervisor for a large gated township in Hyderabad — learning soil, season, and plant behaviour by daily observation.",
  },
  {
    year: "2015",
    title: "Lead Garden Supervisor",
    desc: "Promoted to lead supervisor managing over 6 acres of shared landscaping across 3 residential phases. Coordinated a 12-person maintenance crew.",
  },
  {
    year: "2017",
    title: "Independent Consultation",
    desc: "Began advising apartment associations and villa communities directly — creating maintenance schedules, seasonal replanting plans, and resident garden guidelines.",
  },
  {
    year: "2019",
    title: "Design Training & Certification",
    desc: "Completed intensive coursework in landscape design principles, AutoCAD for site planning, and advanced horticulture — bridging practical experience with formal design methodology.",
  },
  {
    year: "2021",
    title: "Founded Mouli and Co",
    desc: "Launched Mouli and Co to bring thoughtful, maintenance-aware landscape design to residential and commercial clients who value lasting green spaces over short-lived visual impact.",
  },
  {
    year: "2024 →",
    title: "Growing a Greener Community",
    desc: "Now working with 30+ active clients — from boutique villa communities to commercial office campuses — with a team of 8 trained garden professionals.",
  },
];

/* ── Stat cards ─────────────────────────────────────────────── */
const stats = [
  { value: "12+", label: "Years Experience" },
  { value: "30+", label: "Active Projects" },
  { value: "20+", label: "Communities Served" },
  { value: "8", label: "Team Members" },
];

/* ── Fun facts ──────────────────────────────────────────────── */
const funFacts = [
  { icon: Star, text: "Passionate about native Telangana & Andhra flora and heritage garden traditions" },
  { icon: Leaf, text: "Starts every morning with a 6 AM walk through the garden he's currently working on" },
  { icon: Heart, text: "Grows a personal kitchen garden with 25+ herbs and leafy greens at home" },
  { icon: BookOpen, text: "Maintains a hand-drawn plant journal with field notes dating back to 2013" },
];

/* ─────────────────────────────────────────────────────────── */
export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Mouli and Co"
        title="Every Green Space Has a Story."
        description="Meet the founder whose hands-on journey across dozens of residential communities shaped a studio built on practical knowledge, botanical care, and genuine respect for how people live outdoors."
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* ══════════ MOULI PROFILE SECTION ══════════ */}
      <section className="bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

            {/* ── Left: 3D Avatar ── */}
            <Reveal>
              <div className="relative flex flex-col items-center">
                {/* Canvas container */}
                <div className="relative h-[480px] w-full overflow-hidden rounded-3xl border border-forest/12 bg-gradient-to-b from-sage/20 to-cream shadow-xl shadow-forest/10">
                  <MouliAvatarSection />
                  {/* Gradient fade at bottom */}
                  <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-cream/60 to-transparent" />
                </div>

                {/* Name badge */}
                <div className="mt-5 flex flex-col items-center gap-1 rounded-2xl border border-forest/10 bg-white px-7 py-4 shadow-sm">
                  <p className="font-serif text-2xl text-forest">Mouli</p>
                  <p className="text-xs font-medium uppercase tracking-widest text-botanical">
                    Founder &amp; Principal Landscape Designer
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                    <MapPin className="h-3.5 w-3.5 text-botanical" />
                    Hyderabad, Telangana &amp; Andhra Pradesh
                  </p>
                </div>

                {/* Rotate hint */}
                <p className="mt-3 text-center text-[11px] tracking-wide text-muted/70">
                  ↻ Drag to rotate · scroll to zoom
                </p>
              </div>
            </Reveal>

            {/* ── Right: Bio ── */}
            <Reveal>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-botanical">
                  Meet the Founder
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-snug text-forest sm:text-4xl">
                  Mouli — The Gardener Behind Every Green Space.
                </h2>

                <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted">
                  <p>
                    Mouli&apos;s relationship with green spaces began not in a classroom, but on the
                    ground — literally. Over twelve years spent walking, observing, and working
                    inside some of South India&apos;s most demanding residential landscapes taught
                    him what no textbook captures: how a garden actually behaves when real
                    families live around it.
                  </p>
                  <p>
                    Starting as a junior supervisor in a large Hyderabad township, Mouli quickly
                    developed a reputation for noticing things others missed — which corner
                    drainage was causing root rot, which plant selection looked beautiful in a
                    brochure but wilted in the Deccan summer heat, and which maintenance
                    schedule actually kept a garden looking cared for versus simply surviving.
                  </p>
                  <p>
                    By 2017, apartment associations and villa communities were approaching him
                    directly. He formalised his approach with design training in 2019 — not to
                    replace his field knowledge, but to give it sharper language and structure.
                    In 2021, he founded <span className="font-medium text-forest">Mouli and Co</span>,
                    building a studio where maintenance-first thinking and genuine botanical care
                    sit at the heart of every design decision.
                  </p>
                  <p>
                    Today, the studio works with gated communities, villa developments, boutique
                    resorts, and commercial campuses — always with one clear promise: where
                    others overprice the same work, we bring twelve years of hands-on efficiency
                    to deliver everything strictly on budget while leaving our unmistakable mark.
                  </p>
                </div>

                {/* Quote */}
                <blockquote className="mt-8 rounded-2xl border border-botanical/20 bg-white/80 p-5 border-l-4 border-l-botanical shadow-xs">
                  <p className="font-serif text-lg italic leading-relaxed text-forest">
                    &ldquo;Outside, the same work often comes with an inflated price tag.
                    Twelve years in the field taught us how to craft lasting, thoughtful
                    landscapes strictly on budget — and still leave our mark on every space.
                    Ready to transform yours? Reach out and let&apos;s plan it together.&rdquo;
                  </p>
                  <footer className="mt-2.5 text-xs font-medium uppercase tracking-widest text-botanical">
                    — Mouli, Founder · 12+ Years of Hands-On Experience
                  </footer>
                </blockquote>

                {/* Stats */}
                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {stats.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-2xl border border-forest/10 bg-white p-4 text-center shadow-sm"
                    >
                      <p className="font-serif text-2xl text-forest">{s.value}</p>
                      <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-muted">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-medium text-cream transition-colors hover:bg-forest-deep"
                  >
                    <span>Book a Site Consultation</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════ EXPERTISE GRID ══════════ */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-botanical">
              Areas of Expertise
            </p>
            <h2 className="mt-3 font-serif text-3xl text-forest sm:text-4xl">
              Skills Sharpened Over Twelve Years in the Field.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Mouli&apos;s expertise spans the full arc of a green space — from initial soil
              assessment and plant sourcing to long-term maintenance planning and resident
              engagement.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map((item) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.label}>
                  <div className="flex h-full flex-col rounded-3xl border border-forest/10 bg-cream/60 p-7 transition-shadow hover:shadow-md">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest text-cream">
                      <Icon className="h-5 w-5 text-sage" />
                    </span>
                    <h3 className="mt-5 font-serif text-xl text-forest">{item.label}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════ CAREER TIMELINE ══════════ */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-botanical">
              The Journey
            </p>
            <h2 className="mt-3 font-serif text-3xl text-forest sm:text-4xl">
              Twelve Years. One Consistent Commitment.
            </h2>
          </Reveal>

          <div className="mt-12 relative">
            {/* Vertical line */}
            <div className="absolute left-[22px] top-3 bottom-3 w-px bg-forest/15 sm:left-[30px]" />

            <ol className="space-y-10">
              {timeline.map((item, i) => (
                <Reveal key={item.year}>
                  <li className="relative flex gap-6 pl-14 sm:pl-20">
                    {/* Year bubble */}
                    <div className="absolute left-0 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-forest bg-cream text-[11px] font-semibold text-forest sm:h-[60px] sm:w-[60px] sm:text-xs">
                      {item.year.replace(" →", "")}
                      {item.year.includes("→") && (
                        <span className="ml-0.5 text-botanical">→</span>
                      )}
                    </div>
                    <div>
                      <h3 className="font-serif text-xl text-forest">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.desc}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ══════════ FUN FACTS / PERSONAL SIDE ══════════ */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-botanical">
              Beyond the Blueprint
            </p>
            <h2 className="mt-3 font-serif text-3xl text-forest sm:text-4xl">
              The Person Behind the Plants.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {funFacts.map((fact) => {
              const Icon = fact.icon;
              return (
                <Reveal key={fact.text}>
                  <div className="flex flex-col gap-4 rounded-3xl border border-forest/10 bg-cream/70 p-6">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-botanical/15">
                      <Icon className="h-4.5 w-4.5 text-botanical" />
                    </span>
                    <p className="text-sm leading-relaxed text-muted">{fact.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════ GUIDING BOTANICAL PHILOSOPHY ══════════ */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-botanical">
              Our Perspective
            </p>
            <h2 className="mt-3 font-serif text-3xl text-forest sm:text-4xl">
              Practical Knowledge Learned on the Ground.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Working closely inside gated residential communities showed Mouli how real outdoor
              environments behave across seasons — where lawns thin in shade, which entrance
              arrangements greet residents warmly, and how consistent pruning keeps shared
              spaces feeling cared for.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {guidingPrinciples.map((principle) => {
              const Icon = principle.icon;
              return (
                <Reveal key={principle.title}>
                  <div className="flex h-full flex-col rounded-3xl border border-forest/10 bg-white p-7">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest text-cream">
                      <Icon className="h-5 w-5 text-sage" />
                    </span>
                    <h3 className="mt-5 font-serif text-2xl text-forest">{principle.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {principle.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* CTA Banner */}
          <Reveal className="mt-12 rounded-3xl border border-forest/12 bg-forest p-8 text-cream sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h3 className="font-serif text-2xl text-white sm:text-3xl">
                  Planning a new garden or upgrading an apartment common area?
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-cream/80">
                  We welcome residential committees, villa owners, and facility teams for a clear,
                  practical site walkthrough.
                </p>
              </div>
              <Link
                href="/contact"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-medium text-forest transition-colors hover:bg-white"
              >
                <span>Request a Free Consultation</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <WhyChooseUsSection />
      <ProcessSection />
    </>
  );
}
