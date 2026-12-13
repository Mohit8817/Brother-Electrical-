export const SITE_CONFIG = {
  businessName: "Brother Electrical & Plumbing Services",
  shortName: "Brother Services",
  tagline: "Your Service Our Priority",
  streetAddress: "Vimal Nagar, Kamta",
  city: "Lucknow",
  state: "Uttar Pradesh",
  country: "India",
  fullLocation: "Vimal Nagar, Kamta, Lucknow, Uttar Pradesh, India",
  phoneDisplay: "+91 80094 06087",
  phoneHref: "tel:+918009406087",
  whatsappNumber: "918009406087",
  email: "info@brotherelectriclucknow.in",
  workingHours: "Mon – Sun: 8:00 AM – 9:00 PM",
  siteUrl: "https://brotherelectriclucknow.in",
};

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hello Brother Electrical & Plumbing Services, I would like to enquire about a home service in Lucknow.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}

export const LUCKNOW_LOCALITIES = [
  "Kamta (Vimal Nagar)",
  "Gomti Nagar",
  "Indira Nagar",
  "Aliganj",
  "Hazratganj",
  "Jankipuram",
  "Mahanagar",
  "Vikas Nagar",
  "Rajajipuram",
  "Alambagh",
  "Ashiyana",
  "Sushant Golf City",
  "Chowk",
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "Professional Service",
    description:
      "Trained technicians who arrive prepared with proper tools, safety gear, and systematic diagnostic checks.",
    icon: "ShieldCheck",
  },
  {
    title: "Home & Office Solutions",
    description:
      "Complete electrical and plumbing support tailored for independent homes, apartments, shops, and offices.",
    icon: "Building2",
  },
  {
    title: "Reliable Support",
    description:
      "Clear communication from enquiry to completion, with prompt response for urgent electrical and plumbing issues.",
    icon: "Headphones",
  },
  {
    title: "Local Lucknow Service",
    description:
      "Dedicated local team serving residential and commercial neighbourhoods across Lucknow.",
    icon: "MapPin",
  },
  {
    title: "Quality Workmanship",
    description:
      "Clean, neat installations and durable repairs following safe wiring and leak-free plumbing practices.",
    icon: "Wrench",
  },
  {
    title: "Easy Booking",
    description:
      "Book a technician visit directly via phone call, WhatsApp message, or our quick online enquiry form.",
    icon: "CalendarCheck",
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Choose Your Service",
    description:
      "Select the electrical, plumbing, or home maintenance work you need for your property.",
  },
  {
    step: "02",
    title: "Contact Our Team",
    description:
      "Call us, message on WhatsApp, or submit your locality and requirement through our enquiry form.",
  },
  {
    step: "03",
    title: "Schedule a Visit",
    description:
      "We confirm technician availability for your Lucknow locality and arrange a convenient visit time.",
  },
  {
    step: "04",
    title: "Get Your Work Done",
    description:
      "Our technician inspects the issue, completes the work cleanly, and tests everything before leaving.",
  },
] as const;

export const SAMPLE_TESTIMONIALS = [
  {
    name: "Sample Homeowner — Gomti Nagar",
    service: "MCB & DB Box Installation",
    quote:
      "Sample feedback placeholder: Neat distribution board wiring and clear circuit labelling. Everything was tested properly before handover.",
    isSample: true,
  },
  {
    name: "Sample Resident — Indira Nagar",
    service: "Bathroom Plumbing & Geyser Fitting",
    quote:
      "Sample feedback placeholder: Prompt visit for geyser mounting and mixer tap replacement with clean, leak-free connections.",
    isSample: true,
  },
  {
    name: "Sample Office Manager — Hazratganj",
    service: "Office Electrical Maintenance",
    quote:
      "Sample feedback placeholder: Quick fault checking and LED lighting installation for our office floor without disrupting daily work.",
    isSample: true,
  },
] as const;
