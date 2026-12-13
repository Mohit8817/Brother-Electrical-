"use client";

import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/site";

export function ConversionWidgets() {
  return (
    <>
      {/* Desktop / Tablet Floating WhatsApp Button */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-emerald-700 md:inline-flex"
      >
        <MessageCircle className="h-5 w-5" />
        <span>WhatsApp Us</span>
      </a>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-2.5 shadow-[0_-4px_12px_rgba(15,23,42,0.08)] backdrop-blur-sm md:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-3 py-2.5 text-sm font-semibold text-white"
          >
            <Phone className="h-4 w-4 text-amber-accent" />
            <span>Call Now</span>
          </a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 py-2.5 text-sm font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
