import Link from "next/link";
import {
  ArrowLeft,
  Home,
  MessageCircle,
  Phone,
  SearchX,
  Wrench,
} from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/site";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-surface px-4 py-16 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
        <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-navy text-amber-accent shadow-xs">
          <SearchX className="h-8 w-8" aria-hidden="true" />
        </div>

        <p className="mt-6 text-xs font-bold uppercase tracking-widest text-brand-blue">
          Error 404
        </p>
        <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-slate-600">
          Sorry, the page or service link you followed does not exist or may
          have moved. You can return home, browse our Lucknow services, or reach
          our team directly.
        </p>

        {/* Primary Navigation Links */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-light"
          >
            <Home className="h-4 w-4 text-amber-accent" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy transition hover:bg-slate-50"
          >
            <Wrench className="h-4 w-4 text-brand-blue" />
            <span>Browse Services</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy transition hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4 text-slate-500" />
            <span>Contact Us</span>
          </Link>
        </div>

        {/* Direct Help CTA */}
        <div className="mt-8 border-t border-slate-100 pt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Need Immediate Electrical or Plumbing Help in Lucknow?
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-accent px-4 py-2.5 text-xs font-bold text-navy-dark transition hover:bg-amber-400"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Call {SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
