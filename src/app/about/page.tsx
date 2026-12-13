import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { LUCKNOW_LOCALITIES, SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us — Local Electrical & Plumbing Team in Lucknow",
  description:
    "Learn about Brother Electrical & Plumbing Services in Lucknow, Uttar Pradesh. Dedicated residential and office electrical, plumbing, and home maintenance support.",
};

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
            About Us
          </p>
          <h1 className="mt-2 max-w-3xl font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-5xl">
            Dedicated Electrical &amp; Plumbing Support for Lucknow Homes
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {SITE_CONFIG.businessName} provides practical, dependable electrical,
            plumbing, and general home maintenance services exclusively across
            Lucknow, Uttar Pradesh.
          </p>
        </div>
      </section>

      {/* Main Story + Shopfront Photo */}
      <section className="bg-surface py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/shop-signboard.jpeg"
                  alt="Brother Electrical & Plumbing Services Storefront"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="border-t border-slate-200 bg-navy px-5 py-3 text-xs font-medium text-slate-200">
                {SITE_CONFIG.businessName} — &ldquo;{SITE_CONFIG.tagline}&rdquo;
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
              Your Service, Our Priority
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Finding a reliable electrician or plumber who shows up on time,
              explains the fault clearly, and finishes the job neatly should not
              be stressful. At {SITE_CONFIG.businessName}, we bring electrical
              and plumbing expertise together so Lucknow families and office
              managers can rely on one local team.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              From complete house wiring, MCB &amp; DB box dressing, and ceiling
              fan or chandelier installation to bathroom fittings, water
              pipeline repairs, submersible motors, and geysers—we handle both
              small everyday repairs and full-room installations.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Residential & Office Electrical Work",
                "Complete Bathroom & Kitchen Plumbing",
                "Clean Wiring & Leak-Free Joints",
                "Direct Phone & WhatsApp Support",
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-navy"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-blue" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-light"
              >
                <span>Explore All Services</span>
                <ArrowRight className="h-4 w-4 text-amber-accent" />
              </Link>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy transition hover:bg-slate-50"
              >
                <Phone className="h-4 w-4 text-brand-blue" />
                <span>Call {SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Work Standards */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
              How We Approach Every Visit
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Practical standards we follow on every electrical and plumbing job.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-surface p-6">
              <ShieldCheck className="h-7 w-7 text-brand-blue" />
              <h3 className="mt-4 font-heading text-lg font-bold text-navy">
                Safety-First Diagnostics
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                We check circuit load, earthing, and isolation switches before
                replacing breakers or wiring, and pressure-test plumbing lines
                for leaks.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-surface p-6">
              <Wrench className="h-7 w-7 text-brand-blue" />
              <h3 className="mt-4 font-heading text-lg font-bold text-navy">
                Neat Workmanship
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Whether dressing a 3-phase DB box or mounting a ceramic wash
                basin and geyser, we keep wires, pipes, and walls clean.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-surface p-6">
              <MapPin className="h-7 w-7 text-brand-blue" />
              <h3 className="mt-4 font-heading text-lg font-bold text-navy">
                Focused on Lucknow
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                We serve enquiries across{" "}
                {LUCKNOW_LOCALITIES.slice(0, 5).join(", ")} and surrounding
                Lucknow neighbourhoods, confirming visit slots at booking.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
