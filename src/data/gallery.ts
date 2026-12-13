export type GalleryCategory = "all" | "electrical" | "plumbing" | "lighting";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "all">;
  categoryLabel: string;
  image: string;
  description: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "mcb-db",
    title: "3-Phase MCB & DB Box Installation",
    category: "electrical",
    categoryLabel: "Electrical Work",
    image: "/images/mcb-db-box.jpeg",
    description:
      "Neatly dressed 3-phase distribution board with colour-coded wiring, ferrules, and RCCB protection.",
  },
  {
    id: "home-wiring",
    title: "Residential Switchboard & Circuit Inspection",
    category: "electrical",
    categoryLabel: "Electrical Work",
    image: "/images/hero-electrician.jpg",
    description:
      "On-site electrical distribution board testing and circuit safety verification for a Lucknow home.",
  },
  {
    id: "ceiling-fan",
    title: "Ceiling Fan & Recessed LED Installation",
    category: "lighting",
    categoryLabel: "Fans & Lighting",
    image: "/images/ceiling-fan.jpg",
    description:
      "Clean living room ceiling fan mounting paired with warm recessed LED panel lighting.",
  },
  {
    id: "wash-basin",
    title: "Wash Basin & Mixer Tap Plumbing",
    category: "plumbing",
    categoryLabel: "Plumbing Work",
    image: "/images/plumbing-basin.jpg",
    description:
      "Chrome mixer tap installation and ceramic wash basin fitting in a tiled residential bathroom.",
  },
  {
    id: "geyser-voltas",
    title: "Storage Geyser & Valve Installation",
    category: "plumbing",
    categoryLabel: "Geyser & Plumbing",
    image: "/images/geyser-voltas.jpeg",
    description:
      "Wall-mounted storage geyser with braided inlet/outlet hoses and angle valve connections.",
  },
  {
    id: "pipe-leak",
    title: "Water Pipeline Leak Inspection & Repair",
    category: "plumbing",
    categoryLabel: "Plumbing Work",
    image: "/images/pipe-leak-repair.jpeg",
    description:
      "Damaged water pipeline replacement to stop concealed and exposed leakage.",
  },
  {
    id: "submersible-pump",
    title: "Submersible Water Pump Installation",
    category: "plumbing",
    categoryLabel: "Plumbing Work",
    image: "/images/submersible-pump.jpeg",
    description:
      "Residential borewell submersible motor and delivery pipe setup.",
  },
  {
    id: "chandelier",
    title: "Modern Crystal Chandelier Mounting",
    category: "lighting",
    categoryLabel: "Fans & Lighting",
    image: "/images/crystal-chandelier.jpeg",
    description:
      "Precision ceiling anchoring and electrical connection for a multi-ring crystal LED chandelier.",
  },
  {
    id: "pendant-cove",
    title: "Pendant Lights & False Ceiling Cove LEDs",
    category: "lighting",
    categoryLabel: "Other Maintenance • Lighting",
    image: "/images/pendant-cove-lights.jpeg",
    description:
      "Warm pendant hanging lights and perimeter LED strip installation.",
  },
  {
    id: "led-wall-fixture",
    title: "Modern Acrylic LED Wall Light Fixture",
    category: "lighting",
    categoryLabel: "Other Maintenance • Lighting",
    image: "/images/led-wall-fixture.jpeg",
    description:
      "Designer LED wall fixture wiring and mounting for modern residential interiors.",
  },
  {
    id: "exterior-lighting",
    title: "Residential Exterior Facade Lighting",
    category: "lighting",
    categoryLabel: "Fans & Lighting",
    image: "/images/exterior-lighting-2.jpeg",
    description:
      "Full exterior home decorative lighting installation in Lucknow.",
  },
  {
    id: "geyser-midea",
    title: "Bathroom Geyser Mounting & Piping",
    category: "plumbing",
    categoryLabel: "Geyser & Plumbing",
    image: "/images/geyser-midea.jpeg",
    description:
      "Neat bathroom geyser installation with safety valve and 16A power connection.",
  },
  {
    id: "wall-sconce",
    title: "Decorative Staircase Wall Light Fitting",
    category: "lighting",
    categoryLabel: "Fans & Lighting",
    image: "/images/wall-sconce-1.jpeg",
    description:
      "Brass wall sconce installation and concealed wiring connection.",
  },
];
