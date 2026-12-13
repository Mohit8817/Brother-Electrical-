import type { Metadata } from "next";
import { ServicesCatalog } from "@/components/ServicesCatalog";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Electrical, Plumbing & Home Maintenance Services in Lucknow",
  description:
    "Browse all electrical work, plumbing work, geyser installation, MCB & DB box setup, and office maintenance services available in Lucknow.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
            Our Services in Lucknow
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-5xl">
            Electrical, Plumbing &amp; Maintenance Services
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Select a category or individual service below to view what is
            included and book a technician visit for your home or office in
            Lucknow.
          </p>
        </div>
      </section>

      <section className="bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ServicesCatalog />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
