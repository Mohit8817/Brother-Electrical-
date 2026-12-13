import type { Metadata } from "next";
import { WorkGalleryClient } from "@/components/WorkGalleryClient";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Our Work Gallery — Electrical & Plumbing Projects in Lucknow",
  description:
    "View real electrical wiring, 3-phase MCB & DB box installations, geyser fitting, submersible pumps, chandelier lighting, and plumbing work.",
};

export default function OurWorkPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
            Project Gallery
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-5xl">
            Our Electrical &amp; Plumbing Work
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Browse photos from residential and commercial installations, MCB
            distribution boards, geysers, lighting, and pipeline repairs. Click
            any photo to inspect closer.
          </p>
        </div>
      </section>

      <section className="bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <WorkGalleryClient />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
