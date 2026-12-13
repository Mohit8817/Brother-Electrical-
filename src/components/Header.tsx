"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Phone, X, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/our-work", label: "Our Work" },
  { href: "/contact", label: "Contact Us" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
      {/* Subtle top utility bar on desktop */}
      <div className="hidden border-b border-slate-100 bg-navy text-xs text-slate-200 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
          <p className="font-medium tracking-wide">
            Serving Homes &amp; Offices Across Lucknow, Uttar Pradesh
          </p>
          <div className="flex items-center gap-5">
            <span>{SITE_CONFIG.workingHours}</span>
            <a
              href={SITE_CONFIG.phoneHref}
              className="font-semibold text-amber-accent transition hover:text-amber-300"
            >
              Helpline: {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 focus:outline-none"
          aria-label={SITE_CONFIG.businessName}
        >
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-white shadow-xs">
            <Image
              src="/images/logo.jpeg"
              alt="Brother Electrical & Plumbing Services Logo"
              fill
              sizes="44px"
              className="object-cover"
              priority
            />
          </div>
          <div className="leading-tight">
            <span className="block font-heading text-base font-bold tracking-tight text-navy sm:text-lg">
              Brother Electrical
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-brand-blue sm:text-xs">
              &amp; Plumbing Services • Lucknow
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-slate-100 font-semibold text-navy"
                    : "text-slate-600 hover:bg-slate-50 hover:text-navy"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-2 rounded-lg border border-navy/20 bg-white px-3.5 py-2 text-sm font-semibold text-navy transition hover:border-navy hover:bg-slate-50"
          >
            <Phone className="h-4 w-4 text-brand-blue" />
            <span>Call Now</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-accent px-4 py-2 text-sm font-semibold text-navy-dark shadow-xs transition hover:bg-amber-400"
          >
            <span>Get a Quote</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-navy transition hover:bg-slate-100 lg:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-md lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-navy/5 font-semibold text-navy"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
            <a
              href={SITE_CONFIG.phoneHref}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy bg-white px-3 py-2.5 text-sm font-semibold text-navy"
            >
              <Phone className="h-4 w-4" />
              <span>Call Now</span>
            </a>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-accent px-3 py-2.5 text-sm font-semibold text-navy-dark"
            >
              <span>Get a Quote</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
