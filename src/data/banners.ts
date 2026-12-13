export interface HeroBannerSlide {
  id: string;
  badge: string;
  headline: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
}

/**
 * Edit or add hero banner slides here to change the Home page banner text & images.
 */
export const HERO_BANNER_SLIDES: HeroBannerSlide[] = [
  {
    id: "lucknow-home-services",
    badge: "Serving Homes & Businesses Across Lucknow",
    headline: "Reliable Home Electrical & Plumbing Services in Lucknow",
    subtitle:
      "From electrical installations to plumbing repairs, get professional home maintenance services at your doorstep across Lucknow.",
    image: "/images/hero-electrician.jpg",
    imageAlt:
      "Indian electrician inspecting residential MCB distribution board in Lucknow",
    primaryCtaLabel: "Book a Service",
    primaryCtaHref: "/contact",
    secondaryCtaLabel: "Call Now",
  },
  {
    id: "electrical-lighting-setup",
    badge: "Electrical, MCB & Designer Lighting • Lucknow",
    headline: "Complete Home Wiring, MCB Panels & LED Lighting Setup",
    subtitle:
      "Safe 3-phase DB box installation, short-circuit troubleshooting, ceiling fans, and modern pendant or wall lighting for homes and offices.",
    image: "/images/pendant-cove-lights.jpeg",
    imageAlt: "Pendant lights and false ceiling cove LED installation",
    primaryCtaLabel: "Explore Electrical Work",
    primaryCtaHref: "/services/electrical-work",
    secondaryCtaLabel: "Call Now",
  },
  {
    id: "plumbing-geyser-support",
    badge: "Plumbing, Geysers & Pipeline Repair • Kamta, Lucknow",
    headline: "Bathroom Fittings, Geyser Installation & Leak-Free Plumbing",
    subtitle:
      "Wash basin & mixer installation, water leakage repairs, submersible pump setup, and storage or instant geyser mounting across Lucknow.",
    image: "/images/plumbing-basin.jpg",
    imageAlt: "Indian plumber installing chrome mixer tap on ceramic wash basin",
    primaryCtaLabel: "Explore Plumbing Work",
    primaryCtaHref: "/services/plumbing-work",
    secondaryCtaLabel: "Call Now",
  },
];

/**
 * Edit this object to change the highlighted "Other Maintenance Services" banner text.
 */
export const OTHER_MAINTENANCE_BANNER = {
  badge: "Highlighted Category • अन्य मेंटेनेंस कार्य",
  headline: "Other Maintenance Services — Lighting, Geysers & Office Setup",
  subtitle:
    "Specialized installations for modern homes and offices in Lucknow: designer LED & pendant lighting, storage & instant geyser fitting, office workstation wiring, and electrical fault checking.",
  backgroundImage: "/images/pendant-cove-lights.jpeg",
  backgroundAlt: "Decorative pendant lights and cove LED lighting installation",
  primaryCtaLabel: "Explore Other Maintenance",
  primaryCtaHref: "/services/other-maintenance",
  whatsappMessage:
    "Hello, I would like to enquire about Other Maintenance Services (Lighting / Geyser / Office Electrical) in Lucknow.",
};
