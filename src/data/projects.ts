export type ProjectCategory =
  | "All"
  | "Apartment Gardens"
  | "Residential Gardens"
  | "Landscape Design"
  | "Plant Arrangements"
  | "Garden Maintenance";

export interface ProjectItem {
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  isSampleConcept: true;
  sampleLabel: string;
  shortDescription: string;
  overview: string;
  image: string;
  imageAlt: string;
  beforeImage?: string;
  beforeAlt?: string;
  afterImage?: string;
  afterAlt?: string;
  spaceType: string;
  focusAreas: string[];
  plantPalette: string[];
  designNotes: string[];
}

export const projectCategories: ProjectCategory[] = [
  "All",
  "Apartment Gardens",
  "Residential Gardens",
  "Landscape Design",
  "Plant Arrangements",
  "Garden Maintenance",
];

/**
 * SAMPLE CONCEPT PORTFOLIO
 * Notice: Every entry below is clearly identified as a sample design showcase
 * to illustrate visual direction, layout planning, and transformation possibilities
 * until actual project photography from the business is added.
 */
export const projectsData: ProjectItem[] = [
  {
    slug: "courtyard-sanctuary-concept",
    title: "The Courtyard Sanctuary",
    category: "Apartment Gardens",
    isSampleConcept: true,
    sampleLabel: "Sample Concept Showcase",
    shortDescription:
      "Transforming a bare apartment courtyard into a shaded botanical gathering lawn with curved travertine walkways and layered tropical planting.",
    overview:
      "This sample transformation illustrates how an underutilized, patchy residential courtyard can be reimagined into the centerpiece of a gated apartment community. By replacing stark concrete edges with sweeping limestone paths, soft lawn contours, warm timber seating, and tiered tropical borders, the courtyard becomes an inviting daily retreat for residents of all ages.",
    image: "/images/hero-garden.jpg",
    imageAlt:
      "Sample concept of a lush modern apartment courtyard garden with travertine pathways and golden-hour lighting",
    beforeImage: "/images/courtyard-before.jpg",
    beforeAlt:
      "Sample before visual showing a bare, patchy apartment courtyard with empty concrete planters",
    afterImage: "/images/hero-garden.jpg",
    afterAlt:
      "Sample after visual showing the courtyard transformed with emerald lawn, curved stone paths, and lush layered planting",
    spaceType: "Gated Community Central Courtyard",
    focusAreas: [
      "Curved natural stone promenade connecting residential blocks",
      "Layered tropical border planting for soft visual privacy",
      "Open central lawn balanced with shaded timber seating pockets",
      "Warm low-glare pathway lighting for evening community walks",
    ],
    plantPalette: [
      "Areca & Foxtail Palms for airy canopy shade",
      "Strelitzia (Bird of Paradise) & Monstera for sculptural leaves",
      "Ornamental Fountain Grasses for gentle movement",
      "Dense emerald turf suited for community visibility",
    ],
    designNotes: [
      "Designed to keep walking pathways clear and wide while bringing greenery right to eye level.",
      "Plant beds are grouped by moisture requirements to simplify ongoing community maintenance.",
      "Visual showcase only — replace with actual completed photography as projects are documented.",
    ],
  },
  {
    slug: "promenade-entrance-concept",
    title: "Residences Arrival Promenade",
    category: "Apartment Gardens",
    isSampleConcept: true,
    sampleLabel: "Sample Concept Showcase",
    shortDescription:
      "A sweeping residential entrance walkway framed by manicured hedges, sculpted lawn mounds, and rhythmic warm bollard lighting.",
    overview:
      "First impressions in a gated community begin at the arrival promenade. This concept pairs crisp clipped hedges with soft flowering shrubs and canopy shade trees along a gently curving walkway—creating a calm transition from busy city roads into a serene residential environment.",
    image: "/images/service-apartment-community.jpg",
    imageAlt:
      "Sample concept of a landscaped apartment entrance promenade with curved sandstone walkway and manicured hedges",
    spaceType: "Apartment Complex Entrance & Walking Track",
    focusAreas: [
      "Clear sightlines along pedestrian paths and drop-off areas",
      "Layered evergreen borders that hold clean form year-round",
      "Elevated turf mounds to add subtle 3D topography to flat sites",
      "Evening bollard lighting tucked neatly within planting edges",
    ],
    plantPalette: [
      "Trimmed Boxwood / Duranta Border Hedges",
      "Flowering Bougainvillea & Ixora accent clusters",
      "Multi-stem ornamental shade trees",
      "Soft groundcovers along stone borders",
    ],
    designNotes: [
      "Engineered for high-traffic visibility with hardy, resilient perimeter shrubs.",
      "Clean stone curbing prevents soil wash onto pedestrian paving during rains.",
    ],
  },
  {
    slug: "architectural-stepping-garden-concept",
    title: "Limestone Terrace & Courtyard",
    category: "Landscape Design",
    isSampleConcept: true,
    sampleLabel: "Sample Concept Showcase",
    shortDescription:
      "Geometric limestone stepping stones, tiered architectural concrete planters, and sculptural drought-tolerant foliage for a modern residence.",
    overview:
      "Created for contemporary architecture, this sample residential layout contrasts crisp rectilinear stone paving with soft organic textures. Tiered concrete planters elevate agave, ferns, and flowering perennials, while warm timber slats provide natural privacy and dappled morning shadows.",
    image: "/images/service-landscape-design.jpg",
    imageAlt:
      "Sample concept of a modern residential landscape design with limestone stepping stones and tiered planters",
    beforeImage: "/images/courtyard-before.jpg",
    beforeAlt:
      "Sample before visual illustrating an unlandscaped bare ground residential area",
    afterImage: "/images/service-landscape-design.jpg",
    afterAlt:
      "Sample after visual showing architectural stepping stones, emerald turf, and tiered concrete planting beds",
    spaceType: "Modern Villa Side-Yard & Patio",
    focusAreas: [
      "Floating limestone pavers set cleanly into lush lawn grass",
      "Multi-level built-in planters creating visual depth in compact spaces",
      "Warm timber screening paired with vertical foliage",
      "Structured low-maintenance plant composition",
    ],
    plantPalette: [
      "Sculptural Agave & architectural succulents",
      "Sword Ferns for lush mid-tier softness",
      "Compact flowering perennials for seasonal highlights",
      "Fine-blade manicured lawn turf",
    ],
    designNotes: [
      "Demonstrates how even narrow residential side-yards can feel spacious and gallery-like.",
      "Clear geometric lines simplify lawn edging and seasonal upkeep.",
    ],
  },
  {
    slug: "shaded-walkway-retreat-concept",
    title: "Canopy Walkway Retreat",
    category: "Residential Gardens",
    isSampleConcept: true,
    sampleLabel: "Sample Concept Showcase",
    shortDescription:
      "A tranquil stone garden passage bordered by palms, soft grasses, and trimmed hedges bathed in filtered golden sunlight.",
    overview:
      "This residential garden concept focuses on the sensory experience of walking through greenery. Natural stone flagstones wind through layered heights—starting with low clipped borders, rising through airy grasses and broad foliage, and finishing beneath dappled palm fronds.",
    image: "/images/about-walkway.jpg",
    imageAlt:
      "Sample concept of a serene limestone walkway lined with layered palms, ornamental grasses, and trimmed hedges",
    spaceType: "Private Villa Pathway & Garden Corridor",
    focusAreas: [
      "Filtered shade canopy for comfortable daytime walks",
      "Textural layering from groundcover to canopy height",
      "Natural limestone paving with soft organic edges",
      "Calm, resort-inspired sightlines from indoor living rooms",
    ],
    plantPalette: [
      "Layered Ornamental Palms",
      "Fountain Grasses & Foxtail Ferns",
      "Clipped evergreen anchor shrubs",
      "Shade-tolerant understory foliage",
    ],
    designNotes: [
      "Uses overlapping foliage layers to disguise perimeter boundary walls naturally.",
    ],
  },
  {
    slug: "botanical-texture-vignette-concept",
    title: "Shaded Botanical Composition",
    category: "Plant Arrangements",
    isSampleConcept: true,
    sampleLabel: "Sample Concept Showcase",
    shortDescription:
      "Curated plant pairings blending bold elephant ear leaves, feathery ferns, silver-green sage, and moss beside warm limestone.",
    overview:
      "A showcase of thoughtful plant selection for shaded and semi-shaded micro-climates. Rather than relying only on flowers for impact, this arrangement builds lasting visual interest through leaf size, shape, and tonal green contrast—keeping patios, shaded courtyards, and verandas effortlessly vibrant.",
    image: "/images/about-botanical.jpg",
    imageAlt:
      "Sample concept of curated botanical foliage arrangement combining elephant ears, ferns, sage, and limestone",
    spaceType: "Shaded Courtyard, Veranda & Planter Pockets",
    focusAreas: [
      "Bold-vs-fine leaf texture contrast for architectural appeal",
      "Shade-adapted selections that stay deep green without harsh sun",
      "Natural stone accents grounding soft organic planting",
      "Low-clutter evergreen composition across all seasons",
    ],
    plantPalette: [
      "Alocasia / Elephant Ear focal specimens",
      "Boston & Maidenhair Ferns",
      "Velvety silver-green sage & foliage accents",
      "Soft cushion moss & shade groundcovers",
    ],
    designNotes: [
      "Ideal inspiration for north-facing gardens, apartment podiums, and covered terraces.",
    ],
  },
  {
    slug: "manicured-lawn-care-concept",
    title: "Sculpted Lawn & Hedge Care",
    category: "Garden Maintenance",
    isSampleConcept: true,
    sampleLabel: "Sample Concept Showcase",
    shortDescription:
      "Crisp lawn edging, dark mulched planting beds, and precision-trimmed ornamental spheres illustrating disciplined ongoing garden maintenance.",
    overview:
      "Well-executed maintenance is what separates an ordinary yard from a signature landscape. This visual highlights the signature details of structured care: razor-clean bed borders, nutrient-rich dark mulched soil, evenly mowed dense turf, and thoughtfully pruned evergreen forms.",
    image: "/images/service-garden-maintenance.jpg",
    imageAlt:
      "Sample concept showcasing precision-maintained lawn edges, mulched beds, and sculpted evergreen shrubs",
    spaceType: "Ongoing Residential & Community Maintenance Standard",
    focusAreas: [
      "Sharp turf-to-bed edging that frames every planting zone",
      "Precision pruning and shaping to encourage healthy dense foliage",
      "Organic mulching for moisture retention and clean visual finish",
      "Consistent inspection for balanced watering and vitality",
    ],
    plantPalette: [
      "Sculpted Boxwood / Eugenia topiary accents",
      "Dense emerald turfgrass",
      "Layered evergreen border shrubs",
      "Clean organic dark mulch beds",
    ],
    designNotes: [
      "Demonstrates the exact finish quality targeted during recurring garden care visits.",
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((project) => project.slug === slug);
}
