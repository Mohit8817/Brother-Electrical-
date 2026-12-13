import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Flame,
  Headphones,
  MapPin,
  MessageCircle,
  Phone,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { MotionReveal } from "@/components/MotionWrapper";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { SERVICE_CATEGORIES } from "@/data/services";
import { GALLERY_ITEMS } from "@/data/gallery";
import {
  HOW_IT_WORKS,
  LUCKNOW_LOCALITIES,
  SAMPLE_TESTIMONIALS,
  SITE_CONFIG,
  WHY_CHOOSE_US,
  getWhatsAppUrl,
} from "@/data/site";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.businessName} | Electrician & Plumbing Services in Lucknow`,
  description:
    "Reliable home electrical, plumbing, and maintenance services in Lucknow. Book home wiring, MCB installation, geyser fitting, bathroom plumbing, and repairs.",
};

const WHY_ICON_MAP = {
  ShieldCheck,
  Building2,
  Headphones,
  MapPin,
  Wrench,
  CalendarCheck,
} as const;

export default function HomePage() {
  const featuredGallery = GALLERY_ITEMS.slice(0, 6);

  return (
    <>
      {/* B. Full-Width Hero Banner */}
      <section className="relative w-full overflow-hidden bg-navy-dark text-white">
        <Image
          src="/images/hero-electrician.jpg"
          alt="Indian electrician inspecting residential MCB distribution board in Lucknow"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-35"
          priority
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy/85 to-navy-dark/70"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-accent/40 bg-navy-light/80 px-4 py-1.5 text-xs font-semibold text-amber-accent backdrop-blur-xs sm:text-sm">
              <MapPin className="h-4 w-4" />
              <span>Serving Homes &amp; Businesses Across Lucknow</span>
            </div>

            <h1 className="mt-6 font-heading text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
              Reliable Home Electrical &amp; Plumbing Services in Lucknow
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-xl">
              From electrical installations to plumbing repairs, get
              professional home maintenance services at your doorstep across
              Lucknow.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-amber-accent px-7 py-4 text-sm font-bold text-navy-dark shadow-md transition hover:bg-amber-400 sm:text-base"
              >
                <span>Book a Service</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-xs transition hover:bg-white/20 sm:text-base"
              >
                <Phone className="h-4 w-4 text-amber-accent" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-3 border-t border-white/15 pt-6 text-sm text-slate-200 sm:grid-cols-3">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-accent" />
              <span>Residential &amp; Office Solutions</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-accent" />
              <span>Electrical, Plumbing &amp; Lighting</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-accent" />
              <span>Dedicated Local Lucknow Team</span>
            </div>
          </div>
        </div>
      </section>

      {/* C. Services Overview */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                Our Core Services
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Complete Home &amp; Office Maintenance Under One Roof
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Explore our three primary service categories designed for
                residential homes, apartments, and offices in Lucknow.
              </p>
            </div>
          </MotionReveal>

          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {SERVICE_CATEGORIES.map((category, idx) => {
              const isHighlighted = category.slug === "other-maintenance";
              return (
                <MotionReveal key={category.slug} delay={idx * 0.08}>
                  <article
                    className={`group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-md ${
                      isHighlighted
                        ? "border-2 border-amber-accent ring-2 ring-amber-accent/15"
                        : "border border-slate-200"
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <Image
                        src={category.image}
                        alt={category.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      {isHighlighted && (
                        <span className="absolute right-3 top-3 rounded-full bg-amber-accent px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-dark shadow-xs">
                          Featured
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <span className="text-xs font-semibold text-brand-blue">
                        {category.hindiTitle}
                      </span>
                      <h3 className="mt-1 font-heading text-xl font-bold text-navy">
                        {category.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                        {category.shortDescription}
                      </p>
                      <Link
                        href={`/services/${category.slug}`}
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-navy transition group-hover:text-brand-blue"
                      >
                        <span>Explore Services</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* C2. Full-Width Highlight Banner: Other Maintenance Services */}
      <section className="relative w-full overflow-hidden bg-navy py-16 text-white sm:py-20">
        <Image
          src="/images/pendant-cove-lights.jpeg"
          alt="Decorative pendant lights and cove LED lighting installation"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-navy-dark/90 via-navy/85 to-navy-dark/95"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-accent/40 bg-amber-accent/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-accent">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Highlighted Category • अन्य मेंटेनेंस कार्य</span>
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Other Maintenance Services — Lighting, Geysers &amp; Office Setup
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-200 sm:text-lg">
              Specialized installations for modern homes and offices in Lucknow:
              designer LED &amp; pendant lighting, storage &amp; instant geyser
              fitting, office workstation wiring, and electrical fault checking.
            </p>
          </div>

          {/* Full-width 3-photo visual showcase featuring bro_images (12) & (13) */}
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <Link
              href="/services/chandelier-led-installation"
              className="group overflow-hidden rounded-2xl border border-white/15 bg-white/5 backdrop-blur-xs transition hover:border-amber-accent/60"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/images/pendant-cove-lights.jpeg"
                  alt="Pendant lights and false ceiling cove LED installation"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-accent">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Decorative &amp; Cove Lighting</span>
                </div>
                <h3 className="mt-1 font-heading text-lg font-bold text-white">
                  Pendant &amp; False Ceiling LED Lights
                </h3>
                <p className="mt-1.5 text-sm text-slate-300">
                  Warm hanging pendant fixtures, profile strips, and cove
                  lighting for living rooms, cafes, and offices.
                </p>
              </div>
            </Link>

            <Link
              href="/services/fan-light-installation"
              className="group overflow-hidden rounded-2xl border border-white/15 bg-white/5 backdrop-blur-xs transition hover:border-amber-accent/60"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/images/led-wall-fixture.jpeg"
                  alt="Modern acrylic LED wall light fixture installation"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-accent">
                  <Building2 className="h-3.5 w-3.5" />
                  <span>Wall Fixtures &amp; Office Electrical</span>
                </div>
                <h3 className="mt-1 font-heading text-lg font-bold text-white">
                  Designer Wall Lights &amp; Office Wiring
                </h3>
                <p className="mt-1.5 text-sm text-slate-300">
                  Modern LED wall sconces, workstation power points, and clean
                  commercial lighting setups.
                </p>
              </div>
            </Link>

            <Link
              href="/services/geyser-installation"
              className="group overflow-hidden rounded-2xl border border-white/15 bg-white/5 backdrop-blur-xs transition hover:border-amber-accent/60"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/images/geyser-voltas.jpeg"
                  alt="Storage geyser installation in Lucknow"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-accent">
                  <Flame className="h-3.5 w-3.5" />
                  <span>Geysers &amp; Fault Checking</span>
                </div>
                <h3 className="mt-1 font-heading text-lg font-bold text-white">
                  Geyser Fitting &amp; Electrical Fault Check
                </h3>
                <p className="mt-1.5 text-sm text-slate-300">
                  Complete geyser wall-mounting, inlet/outlet plumbing, 16A
                  socket check, and circuit fault diagnostics.
                </p>
              </div>
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
            <div className="flex flex-wrap items-center gap-5 text-sm text-slate-200">
              <span className="inline-flex items-center gap-2">
                <Building2 className="h-4 w-4 text-amber-accent" />
                Office Electrical Work
              </span>
              <span className="inline-flex items-center gap-2">
                <Flame className="h-4 w-4 text-amber-accent" />
                Geyser Installation
              </span>
              <span className="inline-flex items-center gap-2">
                <SearchCheck className="h-4 w-4 text-amber-accent" />
                Electrical Fault Checking
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/services/other-maintenance"
                className="inline-flex items-center gap-2 rounded-lg bg-amber-accent px-5 py-2.5 text-sm font-bold text-navy-dark transition hover:bg-amber-400"
              >
                <span>Explore Other Maintenance</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={getWhatsAppUrl(
                  "Hello, I would like to enquire about Other Maintenance Services (Lighting / Geyser / Office Electrical) in Lucknow."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* D. Why Choose Us */}
      <section className="border-y border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                Why Choose Us
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Practical, Dependable Local Service
              </h2>
              <p className="mt-3 text-base text-slate-600">
                We focus on clean workmanship, transparent communication, and
                timely doorstep support for Lucknow households and workplaces.
              </p>
            </div>
          </MotionReveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon =
                WHY_ICON_MAP[item.icon as keyof typeof WHY_ICON_MAP] ??
                ShieldCheck;
              return (
                <MotionReveal key={item.title} delay={idx * 0.05}>
                  <div className="h-full rounded-xl border border-slate-200 bg-surface p-6 transition hover:border-blue-200 hover:bg-white hover:shadow-xs">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-amber-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. How It Works */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                Simple Process
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                How It Works
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-base text-slate-600">
                Booking an electrician or plumber in Lucknow takes just four
                straightforward steps.
              </p>
            </div>
          </MotionReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((step, idx) => (
              <MotionReveal key={step.step} delay={idx * 0.07}>
                <div className="relative h-full rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 font-heading text-sm font-extrabold text-brand-blue">
                    {step.step}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* F. Our Work Gallery */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                Project Showcase
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Our Recent Electrical &amp; Plumbing Work
              </h2>
              <p className="mt-2 max-w-2xl text-base text-slate-600">
                Real residential installations, distribution boards, geysers,
                lighting, and plumbing repairs completed for customers.
              </p>
            </div>
            <Link
              href="/our-work"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-brand-blue transition hover:text-navy"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredGallery.map((item, idx) => (
              <MotionReveal key={item.id} delay={idx * 0.05}>
                <div className="group overflow-hidden rounded-xl border border-slate-200 bg-surface shadow-xs">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
                      {item.categoryLabel}
                    </span>
                    <h3 className="mt-1 font-heading text-base font-bold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* G. Full-Width Lucknow Service Area Banner */}
      <section className="w-full border-t border-slate-200 bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                Lucknow Service Enquiry Areas
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Your Local Home Service Partner in Lucknow
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                We accept service enquiries across major residential and
                commercial neighbourhoods in Lucknow. Technician availability
                and visit slots are confirmed directly when you book.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-light"
            >
              <span>Check Availability in Your Area</span>
              <ArrowRight className="h-4 w-4 text-amber-accent" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {LUCKNOW_LOCALITIES.map((area) => (
              <div
                key={area}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-semibold text-navy shadow-2xs"
              >
                <MapPin className="h-4 w-4 shrink-0 text-amber-accent" />
                <span>{area}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-500">
            * Listed localities represent service enquiry areas in Lucknow. Slot
            availability is confirmed upon booking.
          </p>
        </div>
      </section>

      {/* H. Customer Testimonials (Clearly Marked Sample Content) */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                Customer Feedback Preview
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                What Homeowners Value in Our Work
              </h2>
            </div>
            <span className="inline-flex w-fit items-center rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900">
              Sample Content (Preview Only)
            </span>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-surface p-6"
              >
                <div>
                  <span className="inline-block rounded bg-slate-200/80 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-700">
                    Sample Review
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-5 border-t border-slate-200 pt-4">
                  <p className="font-heading text-sm font-bold text-navy">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-500">{item.service}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* I. Final CTA */}
      <FinalCtaSection />
    </>
  );
}
