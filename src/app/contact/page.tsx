import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { LUCKNOW_LOCALITIES, SITE_CONFIG, getWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us — Book Electrician or Plumber in Lucknow",
  description:
    "Request electrical, plumbing, or home maintenance service in Lucknow. Call now, message on WhatsApp, or submit your locality and requirement.",
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
            Contact &amp; Service Enquiry
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-5xl">
            Request an Electrician or Plumber in Lucknow
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Share your service requirement and Lucknow locality below, or call /
            WhatsApp us directly to confirm technician availability.
          </p>
        </div>
      </section>

      <section className="bg-surface py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Enquiry Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <h2 className="font-heading text-2xl font-bold text-navy">
              Service Enquiry Form
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Fill in your details and tap &ldquo;Request a Service&rdquo; to
              prepare your booking summary for WhatsApp or phone confirmation.
            </p>
            <div className="mt-6">
              <Suspense
                fallback={
                  <div className="h-72 animate-pulse rounded-xl bg-slate-100" />
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>

          {/* Direct Contact Info & Map */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="font-heading text-xl font-bold text-navy">
                Direct Contact
              </h2>
              <div className="mt-5 space-y-4">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-surface p-4 transition hover:border-brand-blue"
                >
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy text-amber-accent">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Call Now
                    </p>
                    <p className="font-heading text-base font-bold text-navy">
                      {SITE_CONFIG.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 transition hover:bg-emerald-50"
                >
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                      WhatsApp Enquiry
                    </p>
                    <p className="font-heading text-base font-bold text-navy">
                      Chat on WhatsApp
                    </p>
                    <p className="text-xs text-slate-600">
                      Share photos of the fault or fitting directly
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-surface p-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-brand-blue">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Address &amp; Service Location
                    </p>
                    <p className="font-heading text-sm font-bold text-navy">
                      {SITE_CONFIG.fullLocation}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Enquiries accepted across{" "}
                      {LUCKNOW_LOCALITIES.slice(0, 6).join(", ")}, and nearby
                      Lucknow areas.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-surface p-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-brand-blue">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Working Hours
                    </p>
                    <p className="font-heading text-sm font-bold text-navy">
                      {SITE_CONFIG.workingHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Lucknow Google Maps */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
              <div className="border-b border-slate-200 px-5 py-3.5">
                <h3 className="font-heading text-sm font-bold text-navy">
                  Vimal Nagar, Kamta — Lucknow Map
                </h3>
              </div>
              <div className="aspect-[16/10] w-full bg-slate-100">
                <iframe
                  title="Vimal Nagar Kamta Lucknow Location Map"
                  src="https://www.google.com/maps?q=Vimal+Nagar,Kamta,Lucknow,Uttar+Pradesh,India&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
