export interface GardenHotspot {
  id: string;
  label: string;
  category: "Tree & Canopy" | "Tropical Flora" | "Hardscape" | "Lawn Zone" | "Outdoor Living" | "Water & Light";
  position: [number, number, number];
  cameraTarget: [number, number, number];
  cameraPosition: [number, number, number];
  botanicalName?: string;
  sunlight: string;
  maintenance: string;
  description: string;
  designRole: string;
}

export const gardenHotspots: GardenHotspot[] = [
  {
    id: "canopy-trees",
    label: "Sculpted Shade Canopy",
    category: "Tree & Canopy",
    position: [-3.4, 2.35, -2.5],
    cameraTarget: [-3.2, 1.4, -2.2],
    cameraPosition: [1.8, 3.6, 3.4],
    botanicalName: "Plumeria & Multi-Stem Ornamental Shade Trees",
    sunlight: "Full Sun (6+ hrs)",
    maintenance: "Low — seasonal crown shaping",
    description:
      "Multi-layered canopy trees anchor the northern corner of the courtyard, casting soft dappled shade across seating zones and cooling ambient surfaces.",
    designRole:
      "Establishes vertical architectural scale and softens taller apartment or villa facades.",
  },
  {
    id: "tropical-border",
    label: "Layered Tropical Border",
    category: "Tropical Flora",
    position: [3.2, 1.15, -2.3],
    cameraTarget: [2.8, 0.7, -2.1],
    cameraPosition: [-1.2, 2.8, 3.4],
    botanicalName: "Strelitzia, Monstera & Ornamental Palms",
    sunlight: "Partial to Bright Indirect Sun",
    maintenance: "Moderate — regular grooming & mulching",
    description:
      "Tall palms step down cleanly into broad-leaf tropical plants and low border ferns, creating lush depth without crowding adjacent walkways.",
    designRole:
      "Frames perimeter walls with natural privacy and rich botanical texture year-round.",
  },
  {
    id: "travertine-path",
    label: "Travertine Stepping Promenade",
    category: "Hardscape",
    position: [-0.3, 0.35, 2.2],
    cameraTarget: [0, 0.2, 1.4],
    cameraPosition: [4.2, 3.2, 6.2],
    sunlight: "All Exposures",
    maintenance: "Minimal — periodic sweeping & edging",
    description:
      "Wide, warm-toned natural stone slabs curve gently across the central turf, guiding natural foot traffic while protecting lawn roots from wear.",
    designRole:
      "Creates an effortless architectural flow connecting entrances, lounges, and garden pockets.",
  },
  {
    id: "central-lawn",
    label: "Manicured Emerald Lawn",
    category: "Lawn Zone",
    position: [-1.9, 0.3, 0.7],
    cameraTarget: [-1.5, 0.1, 0.6],
    cameraPosition: [3.5, 3.8, 5.2],
    botanicalName: "Fine-Blade Zoysia / Bermuda Turf",
    sunlight: "Full to Partial Sun",
    maintenance: "Scheduled mowing & crisp edging",
    description:
      "An open, gently contoured emerald turf expanse gives the eye visual breathing room and balances the denser perimeter planting beds.",
    designRole:
      "Acts as the calm green canvas that unifies pathways, seating, and specimen trees.",
  },
  {
    id: "timber-pergola",
    label: "Cedar Lounge Pavilion",
    category: "Outdoor Living",
    position: [2.8, 1.85, 1.6],
    cameraTarget: [2.5, 0.9, 1.5],
    cameraPosition: [-2.4, 3.3, 5.4],
    sunlight: "Filtered Pergola Shade",
    maintenance: "Annual natural wood oil finish",
    description:
      "A clean-lined timber pergola shelters minimalist stone-and-teak seating, creating a calm social corner for residents, families, or guests.",
    designRole:
      "Transforms decorative greenery into a genuinely livable outdoor room.",
  },
  {
    id: "reflecting-pool",
    label: "Stone Reflecting Basin & Lighting",
    category: "Water & Light",
    position: [0.2, 0.45, -1.6],
    cameraTarget: [0.2, 0.3, -1.5],
    cameraPosition: [4.0, 2.9, 3.6],
    sunlight: "Partial Sun (reduces algae)",
    maintenance: "Simple circulation & skimming",
    description:
      "A low basalt-rimmed reflecting basin mirrors sky and foliage by day, paired with warm low-voltage bollard lights that bring the garden alive at dusk.",
    designRole:
      "Introduces serene acoustic calm and a sculptural focal center for the entire courtyard.",
  },
];

export const cameraPresets = [
  {
    id: "overview",
    label: "Full Courtyard",
    position: [8.2, 6.2, 8.6] as [number, number, number],
    target: [0, 0.4, 0] as [number, number, number],
  },
  {
    id: "walkway",
    label: "Pathway View",
    position: [-0.6, 2.2, 7.6] as [number, number, number],
    target: [0.1, 0.6, -1.2] as [number, number, number],
  },
  {
    id: "pergola",
    label: "Lounge Terrace",
    position: [-2.6, 3.2, 5.8] as [number, number, number],
    target: [2.4, 0.9, 1.4] as [number, number, number],
  },
  {
    id: "aerial",
    label: "Architectural Plan",
    position: [0.2, 11.4, 4.2] as [number, number, number],
    target: [0, 0, 0] as [number, number, number],
  },
];
