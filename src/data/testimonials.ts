export interface TestimonialItem {
  id: string;
  quote: string;
  role: string;
  propertyType: string;
  isPlaceholder: true;
}

/**
 * PLACEHOLDER TESTIMONIALS
 * Replace each entry below with verified client feedback and real names/communities
 * once collected. Keep honest attribution—never publish unverified reviews as real.
 */
export const testimonialsData: TestimonialItem[] = [
  {
    id: "placeholder-1",
    quote:
      "[Sample Placeholder] Having someone who genuinely understands apartment community walkways, plant spacing, and day-to-day maintenance makes all the difference in keeping shared green spaces welcoming.",
    role: "Community Committee Member (Sample Placeholder)",
    propertyType: "Gated Apartment Complex",
    isPlaceholder: true,
  },
  {
    id: "placeholder-2",
    quote:
      "[Sample Placeholder] The plant combinations suggested for our shaded courtyard and sunny entrance pathways stayed healthy and balanced—thoughtful planning instead of guesswork.",
    role: "Residential Homeowner (Sample Placeholder)",
    propertyType: "Independent Villa Garden",
    isPlaceholder: true,
  },
  {
    id: "placeholder-3",
    quote:
      "[Sample Placeholder] Clean lawn edging, neat pruning, and reliable attention to detail gave our outdoor entrance an architectural calm that visitors immediately notice.",
    role: "Facility Manager (Sample Placeholder)",
    propertyType: "Commercial Office Courtyard",
    isPlaceholder: true,
  },
];
