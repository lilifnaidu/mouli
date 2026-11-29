export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  deliverables: string[];
  idealFor: string[];
  careApproach: string;
  faqs: ServiceFaq[];
}

export const servicesData: ServiceItem[] = [
  {
    slug: "landscape-design",
    number: "01",
    title: "Landscape Design",
    shortTitle: "Landscape Design",
    tagline: "Architectural garden layouts shaped for everyday living.",
    summary:
      "Modern garden layouts, creative outdoor arrangements, and bespoke residential landscaping tailored to sunlight, movement, and architecture.",
    description:
      "A memorable garden begins long before the first plant enters the soil. Our landscape design process studies how light moves across your property, how residents walk through the space, and how greenery can soften architectural lines. We create cohesive layouts that balance open lawns, layered foliage, textured pathways, and inviting seating pockets—ensuring the space looks refined from day one and matures gracefully over time.",
    image: "/images/service-landscape-design.jpg",
    imageAlt:
      "Modern residential garden layout with limestone stepping stones, tiered planters, and layered foliage",
    highlights: [
      "Modern garden layouts",
      "Creative outdoor arrangements",
      "Residential landscaping",
    ],
    deliverables: [
      "Site walkthrough covering sunlight exposure, drainage flow, and foot-traffic patterns",
      "Zoned planting and spatial layout concept tailored to your architecture",
      "Plant palette combining structural evergreens, focal trees, and seasonal textures",
      "Pathway, edging, and planter arrangement recommendations",
      "Practical upkeep guidelines so the design remains manageable long-term",
    ],
    idealFor: [
      "Independent villas and contemporary residences",
      "Courtyards, side-yards, and terrace gardens",
      "Residential layouts ready for a structured green overhaul",
    ],
    careApproach:
      "Every layout is planned with maintenance in mind—grouping plants with compatible sunlight and watering needs so the garden stays lush without unnecessary complexity.",
    faqs: [
      {
        question: "Can you design around an existing structure or partial garden?",
        answer:
          "Yes. We evaluate existing mature trees, hardscaping, and walls so we can preserve healthy elements while redesigning beds, pathways, and plant layers around them.",
      },
      {
        question: "Do you handle both design and on-site installation?",
        answer:
          "Yes. We can plan the layout and carry it seamlessly into garden development, plant sourcing, installation, and ongoing care.",
      },
    ],
  },
  {
    slug: "garden-development",
    number: "02",
    title: "Garden Development",
    shortTitle: "Garden Development",
    tagline: "Turning bare soil and unused pockets into thriving green spaces.",
    summary:
      "New plant installations, lush lawn development, and complete garden transformations executed with soil preparation and horticultural precision.",
    description:
      "Healthy landscapes start beneath the surface. Our garden development service transforms empty yards, bare residential plots, and tired planting beds into vibrant, structured gardens. From soil conditioning and grading to fresh turf installation and layered planting, we manage every on-ground step carefully so roots establish quickly and lawns grow thick, even, and resilient.",
    image: "/images/service-garden-maintenance.jpg",
    imageAlt:
      "Freshly developed emerald green lawn bordered by sculpted planting beds and dark rich soil",
    highlights: [
      "New plant installations",
      "Lawn development",
      "Garden transformation",
    ],
    deliverables: [
      "Clearing, soil conditioning, and bed preparation for healthy root establishment",
      "Selection and installation of vibrant lawn grass suited to local sun conditions",
      "Precision placement of specimen plants, border shrubs, and groundcovers",
      "Clean bed edging, mulching, and finishing touches for an immediate polished look",
      "Initial establishment guidance for watering and early growth care",
    ],
    idealFor: [
      "Newly constructed homes and apartment courtyards",
      "Patchy or overgrown outdoor areas needing complete renewal",
      "Bare perimeter spaces ready to become green community assets",
    ],
    careApproach:
      "We focus heavily on proper soil depth, spacing, and drainage during installation—preventing overcrowding and supporting durable, healthy growth.",
    faqs: [
      {
        question: "How do you decide which lawn grass works best for our area?",
        answer:
          "We assess daily direct sunlight hours, shade from surrounding buildings, and expected foot traffic before recommending turf varieties that will stay dense and green.",
      },
      {
        question: "Can a neglected garden be renewed without rebuilding everything?",
        answer:
          "Often, yes. Reworking soil nutrition, redefining bed edges, refreshing turf, and replacing struggling plants can dramatically transform an existing space.",
      },
    ],
  },
  {
    slug: "plant-selection-arrangement",
    number: "03",
    title: "Plant Selection & Arrangement",
    shortTitle: "Plant Selection",
    tagline: "The right plant in the right place—composed like living sculpture.",
    summary:
      "Curated indoor and outdoor plants, seasonal color accents, and decorative arrangements matched carefully to your space and sunlight.",
    description:
      "Choosing plants solely on how they look at a nursery often leads to yellowing foliage and wasted investment. Drawing from hands-on horticultural experience, we curate indoor and outdoor plant combinations based on real micro-conditions—sunlight intensity, wind exposure, humidity, and available space. We arrange contrasting leaf forms, heights, and planters to create balanced botanical compositions that thrive.",
    image: "/images/about-botanical.jpg",
    imageAlt:
      "Curated botanical arrangement of tropical foliage, ferns, and sage textures beside natural stone",
    highlights: [
      "Indoor and outdoor plants",
      "Seasonal plants",
      "Decorative plant arrangements",
      "Plant combinations based on space and sunlight",
    ],
    deliverables: [
      "Sunlight and micro-climate mapping for shaded, semi-shaded, and full-sun zones",
      "Layered plant pairings balancing canopy height, mid-tier foliage, and groundcover",
      "Indoor lobby, balcony, and veranda planter styling",
      "Seasonal flowering rotations to keep entrances and focal beds lively",
      "Simple care notes covering watering rhythm and pruning basics",
    ],
    idealFor: [
      "Apartment lobbies, balconies, and shaded corridors",
      "Villa verandas, courtyards, and sunlit garden borders",
      "Commercial reception areas and hospitality entrances",
    ],
    careApproach:
      "By matching every plant to the exact light level it naturally prefers, foliage stays vibrant with far less stress and lower replacement costs.",
    faqs: [
      {
        question: "Do you arrange plants for shaded balconies or apartment corridors?",
        answer:
          "Yes. Many residential spaces receive indirect or partial light—we specialize in resilient shade-loving foliage that remains lush without harsh direct sun.",
      },
      {
        question: "Can you refresh seasonal flowering beds throughout the year?",
        answer:
          "Yes. We design permanent evergreen frameworks accented with seasonal flowering pockets that can be refreshed cleanly as seasons shift.",
      },
    ],
  },
  {
    slug: "apartment-community-landscaping",
    number: "04",
    title: "Apartment & Gated Community Landscaping",
    shortTitle: "Community Landscaping",
    tagline: "Welcoming, resilient green spaces built for shared everyday life.",
    summary:
      "Common-area gardens, grand entrance landscaping, walking pathway greenery, and practical community garden development.",
    description:
      "Managing greenery across an apartment complex or gated community requires a unique blend of visual pride and day-to-day practicality. Grounded in direct hands-on experience supervising gated community and apartment gardens, we understand resident walkways, entrance sightlines, children's play perimeters, and association upkeep budgets. We develop inviting communal landscapes that elevate property appeal and stay tidy through every season.",
    image: "/images/service-apartment-community.jpg",
    imageAlt:
      "Landscaped apartment community promenade with curved stone pathway, manicured hedges, and lush planting beds",
    highlights: [
      "Common-area gardens",
      "Entrance landscaping",
      "Walking pathway greenery",
      "Community garden development",
    ],
    deliverables: [
      "Impressive main entrance and driveway greenery that creates a welcoming arrival",
      "Layered border plantings and shade accents along walking tracks and promenades",
      "Revitalization of podium gardens, central courtyards, and clubhouse surrounds",
      "Durable, resident-friendly plant choices suited for high-visibility shared spaces",
      "Structured maintenance planning aligned with association schedules",
    ],
    idealFor: [
      "Resident Welfare Associations (RWAs) and apartment management committees",
      "Gated villa communities and residential townships",
      "Property managers upgrading older common-area landscapes",
    ],
    careApproach:
      "Our firsthand background supervising apartment landscapes ensures pathways remain clear, edges stay crisp, and shared lawns recover cleanly from daily community use.",
    faqs: [
      {
        question: "Can we upgrade our apartment garden in manageable phases?",
        answer:
          "Yes. Many associations start with high-impact zones such as the main entrance and walking track before expanding to inner courtyards and perimeter beds.",
      },
      {
        question: "Do you work with existing community gardening teams or handle maintenance directly?",
        answer:
          "We can provide turnkey landscaping and routine maintenance, or assist associations in planning layouts and plant selections tailored to their ongoing care capacity.",
      },
    ],
  },
  {
    slug: "garden-maintenance",
    number: "05",
    title: "Garden Maintenance",
    shortTitle: "Garden Maintenance",
    tagline: "Consistent, detail-driven care that keeps landscapes thriving.",
    summary:
      "Regular plant care, precision pruning and trimming, crisp lawn maintenance, and thorough garden cleaning and upkeep.",
    description:
      "Even the finest landscape design loses its charm without attentive ongoing care. Our garden maintenance service preserves the visual discipline and botanical health of your outdoor spaces week after week. From clean lawn mowing and hedge shaping to seasonal pruning, weeding, soil aeration, and thorough clearing, we keep your greenery looking intentional, fresh, and well-cared-for.",
    image: "/images/hero-garden.jpg",
    imageAlt:
      "Immaculately maintained modern community garden with trimmed greenery, clean stone walkways, and lush turf",
    highlights: [
      "Regular plant care",
      "Pruning and trimming",
      "Lawn maintenance",
      "Garden cleaning and upkeep",
    ],
    deliverables: [
      "Scheduled lawn mowing, edging, and turf health monitoring",
      "Precision hedge trimming, shrub shaping, and deadheading for neat silhouettes",
      "Bed weeding, soil loosening, and clean organic mulching",
      "Plant health observation to catch pest or moisture issues early",
      "Leaf clearing, pathway sweeping, and complete post-visit garden tidying",
    ],
    idealFor: [
      "Apartment complexes and gated community common areas",
      "Private villa gardens and landscaped home yards",
      "Commercial campuses seeking consistently pristine grounds",
    ],
    careApproach:
      "Great maintenance is proactive rather than reactive—consistent trimming, clean edges, and observant plant care prevent small issues from turning into costly replanting.",
    faqs: [
      {
        question: "Can maintenance schedules be customized to the size of our garden?",
        answer:
          "Yes. Depending on plant density, lawn area, and seasonal growth, we recommend an appropriate recurring visit schedule after inspecting your space.",
      },
      {
        question: "Do you also revive gardens that have been neglected for a while?",
        answer:
          "Yes. We can start with a deep clean-up, restorative pruning, and soil refresh, then transition into steady routine care.",
      },
    ],
  },
  {
    slug: "commercial-landscaping",
    number: "06",
    title: "Commercial Landscaping",
    shortTitle: "Commercial Landscaping",
    tagline: "Calm, refined greenery that elevates every first impression.",
    summary:
      "Office gardens, welcoming outdoor green spaces, and crisp architectural entrance arrangements designed for professional environments.",
    description:
      "Outdoor greenery shapes how visitors, clients, and teams experience a commercial space before they ever step inside. We create clean, architectural commercial landscapes—combining structured evergreen planters, ornamental grasses, welcoming entrance arrangements, and peaceful outdoor break areas that project professionalism while staying neat and dependable throughout the year.",
    image: "/images/service-commercial-landscaping.jpg",
    imageAlt:
      "Contemporary commercial office courtyard with architectural trees, feather grasses, and natural stone seating",
    highlights: [
      "Office gardens",
      "Outdoor green spaces",
      "Attractive entrance arrangements",
    ],
    deliverables: [
      "Architectural entrance planters and arrival framing for offices and showrooms",
      "Calm outdoor courtyard gardens and shaded seating greenery for staff and visitors",
      "Low-clutter, structured evergreen palettes that stay sharp year-round",
      "Indoor-outdoor foyer plant styling that complements modern glass and stone facades",
      "Scheduled upkeep planned quietly around business operating hours",
    ],
    idealFor: [
      "Corporate offices and business parks",
      "Boutique clinics, studios, and commercial showrooms",
      "Hospitality venues and retail entrances",
    ],
    careApproach:
      "Commercial spaces demand year-round consistency—we prioritize hardy, tidy botanical selections that keep facades crisp and inviting without messy leaf drop.",
    faqs: [
      {
        question: "Can landscaping be designed for compact commercial entrances or paved plazas?",
        answer:
          "Yes. Thoughtfully proportioned architectural planters, vertical layering, and sculptural foliage can transform even narrow paved frontages.",
      },
      {
        question: "How do you keep commercial greenery looking uniform all year?",
        answer:
          "We anchor every commercial scheme with durable evergreen structure and pair it with scheduled trimming and seasonal refresh accents.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((service) => service.slug === slug);
}
