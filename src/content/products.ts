export type ProductGrade = { name: string; note: string; image?: string };

export type ProductLine = {
  slug: string;
  index: string; // catalog-style index
  name: string;
  short: string; // one-line for cards
  summary: string; // page intro
  image: string;
  specs: string[]; // mono "spec tags"
  grades: ProductGrade[];
  applications: string[];
};

/**
 * The five industrial-wiper lines Fripe supplies (per the brand assets).
 * NOTE: packaging weights/sizes below are typical bulk-wiper formats — TODO: confirm
 * exact pack sizes, cut dimensions and MOQs with the sales team before launch.
 */
export const productLines: ProductLine[] = [
  {
    slug: "colour-white-tshirt-wipers",
    index: "01",
    name: "Colour & White T-Shirt Wipers",
    short: "Soft, highly absorbent knit-cotton t-shirt wipers in white and assorted colours.",
    summary:
      "Made from reclaimed knit-cotton t-shirt fabric, these wipers are soft, lint-controlled and highly absorbent — ideal for general-purpose cleaning, wiping and polishing. Available in bright white for cleaner finishes and assorted colours for everyday workshop use.",
    image: "/images/products/wiper-light.webp",
    specs: ["Knit cotton", "Highly absorbent", "Bulk bales", "White / colour"],
    grades: [
      { name: "White t-shirt wipers", note: "Bleached white knit cotton for cleaner, lighter wiping work." },
      { name: "Colour t-shirt wipers", note: "Assorted-colour knit cotton for heavy-duty everyday cleaning." },
    ],
    applications: ["General cleaning", "Polishing & finishing", "Workshops & garages", "Facility maintenance"],
  },
  {
    slug: "hosiery-terry-towel-wipers",
    index: "02",
    name: "Hosiery & Terry Towel Wipers",
    short: "Fine hosiery-cotton and looped terry-towel wipers for high absorbency.",
    summary:
      "Hosiery-cotton and terry-towel wipers offer excellent liquid pick-up thanks to their soft, looped and fine-knit structures. A go-to for soaking up spills, drying surfaces and cleaning where high absorbency matters most.",
    image: "/images/products/wiper-hosiery.webp",
    specs: ["Hosiery cotton", "Terry loop", "High absorbency", "Bulk bales"],
    grades: [
      { name: "Hosiery wipers", note: "Fine, soft hosiery-cotton wipers for delicate and general wiping." },
      { name: "Terry towel wipers", note: "Looped terry fabric for maximum liquid absorption." },
    ],
    applications: ["Spill clean-up", "Surface drying", "Kitchens & facilities", "Industrial cleaning"],
  },
  {
    slug: "sweatshirt-fleece-wipers",
    index: "03",
    name: "Sweat Shirt & Fleece Wipers",
    short: "Thick, durable sweat-shirt and fleece wipers for heavy-duty jobs.",
    summary:
      "Heavier sweat-shirt and fleece wipers are thick, soft and hard-wearing — built for tough, abrasive cleaning where lighter cloths wear out fast. Excellent for grease, oil and stubborn residues.",
    image: "/images/products/wiper-fleece.webp",
    specs: ["Fleece / sweat", "Heavy-duty", "Soft & thick", "Bulk bales"],
    grades: [
      { name: "Sweat shirt wipers", note: "Dense brushed-cotton wipers for heavy wiping and scrubbing." },
      { name: "Fleece wipers", note: "Soft, high-absorbency fleece for grease and oil clean-up." },
    ],
    applications: ["Heavy machinery", "Grease & oil wiping", "Automotive servicing", "Engineering shops"],
  },
  {
    slug: "light-heavy-cotton-wipers",
    index: "04",
    name: "Light & Heavy Cotton Wipers",
    short: "Woven cotton wipers in light and heavy weights for every cleaning task.",
    summary:
      "Woven-cotton wipers in both light and heavy weights cover the full range of industrial wiping needs — from quick, light-duty wipes to robust, heavy-duty cleaning. Lint-controlled and graded for consistent performance.",
    image: "/images/products/wiper-sweat.webp",
    specs: ["Woven cotton", "Light & heavy", "Lint-controlled", "Bulk bales"],
    grades: [
      { name: "Light cotton wipers", note: "Lightweight woven cotton for everyday, light-duty wiping." },
      { name: "Heavy cotton wipers", note: "Thicker woven cotton for durable, heavy-duty cleaning." },
    ],
    applications: ["General-purpose wiping", "Printing & packaging", "Maintenance", "Manufacturing lines"],
  },
  {
    slug: "flannel-printed-wipers",
    index: "05",
    name: "Flannel & Printed Wipers",
    short: "Soft brushed flannel and assorted printed-cotton wipers in bulk.",
    summary:
      "Brushed flannel and printed-cotton wipers are soft, absorbent and economical — a cost-effective choice for high-volume cleaning, dusting and general workshop use where bulk supply is the priority.",
    image: "/images/products/wiping-rags.webp",
    specs: ["Brushed flannel", "Printed cotton", "Economical", "Bulk bales"],
    grades: [
      { name: "Flannel wipers", note: "Soft brushed flannel for dusting, polishing and gentle wiping." },
      { name: "Printed cotton wipers", note: "Assorted printed-cotton wipers for high-volume general use." },
    ],
    applications: ["Dusting & polishing", "High-volume cleaning", "Workshops", "Wholesale & export"],
  },
];

export const getProductLine = (slug: string) => productLines.find((p) => p.slug === slug);
