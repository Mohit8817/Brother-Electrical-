import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/site";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-slate-800 bg-navy-dark text-slate-300 pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-6">
          {/* Business Intro */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-full border border-slate-600 bg-white">
                <Image
                  src="/images/logo.jpeg"
                  alt={SITE_CONFIG.businessName}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-heading text-lg font-bold text-white">
                  {SITE_CONFIG.businessName}
                </p>
                <p className="text-xs font-medium text-amber-accent">
                  &ldquo;{SITE_CONFIG.tagline}&rdquo;
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Dependable residential and commercial electrical, plumbing, and
              home maintenance services exclusively for homes and businesses in
              Lucknow, Uttar Pradesh.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg bg-brand-blue px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-blue-dark"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call Now</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-white">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/our-work" className="transition hover:text-white">
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Contact &amp; Book
                </Link>
              </li>
            </ul>
          </div>

          {/* Electrical Services */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Electrical
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/services/complete-home-wiring"
                  className="transition hover:text-white"
                >
                  Complete Home Wiring
                </Link>
              </li>
              <li>
                <Link
                  href="/services/mcb-installation"
                  className="transition hover:text-white"
                >
                  MCB &amp; RCCB Installation
                </Link>
              </li>
              <li>
                <Link
                  href="/services/db-box-installation"
                  className="transition hover:text-white"
                >
                  DB Box Installation
                </Link>
              </li>
              <li>
                <Link
                  href="/services/fan-light-installation"
                  className="transition hover:text-white"
                >
                  Fan &amp; Light Fitting
                </Link>
              </li>
              <li>
                <Link
                  href="/services/inverter-battery-connection"
                  className="transition hover:text-white"
                >
                  Inverter Connection
                </Link>
              </li>
            </ul>
          </div>

          {/* Plumbing & Other Services */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Plumbing &amp; More
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/services/water-pipeline-installation"
                  className="transition hover:text-white"
                >
                  Water Pipeline Work
                </Link>
              </li>
              <li>
                <Link
                  href="/services/bathroom-fitting"
                  className="transition hover:text-white"
                >
                  Bathroom &amp; Tap Fitting
                </Link>
              </li>
              <li>
                <Link
                  href="/services/water-leakage-repair"
                  className="transition hover:text-white"
                >
                  Water Leakage Repair
                </Link>
              </li>
              <li>
                <Link
                  href="/services/geyser-installation"
                  className="transition hover:text-white"
                >
                  Geyser Installation
                </Link>
              </li>
              <li>
                <Link
                  href="/services/office-electrical-work"
                  className="transition hover:text-white"
                >
                  Office Electrical Work
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Location */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Lucknow Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-accent" />
                <span>{SITE_CONFIG.fullLocation}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-accent" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="font-medium text-white transition hover:text-amber-accent"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-accent" />
                <span>{SITE_CONFIG.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {currentYear} {SITE_CONFIG.businessName}. All rights
            reserved.
          </p>
          <p>Electrical, Plumbing &amp; Home Maintenance — Lucknow, UP</p>
        </div>
      </div>
    </footer>
  );
}
