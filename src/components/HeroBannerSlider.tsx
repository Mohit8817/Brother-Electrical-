"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
} from "lucide-react";
import type { HeroBannerSlide } from "@/data/banners";
import { SITE_CONFIG } from "@/data/site";

export function HeroBannerSlider({ slides }: { slides: HeroBannerSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[activeIndex] ?? slides[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="relative w-full overflow-hidden bg-navy-dark text-white">
      {/* Smooth Crossfade + Subtle Scale Background Image */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 0.35, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={current.image}
            alt={current.imageAlt}
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
          />
        </motion.div>
      </AnimatePresence>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy/85 to-navy-dark/70"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="min-h-[300px] max-w-3xl sm:min-h-[330px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-accent/40 bg-navy-light/80 px-4 py-1.5 text-xs font-semibold text-amber-accent backdrop-blur-xs sm:text-sm">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{current.badge}</span>
              </div>

              <h1 className="mt-6 font-heading text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
                {current.headline}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-xl">
                {current.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={current.primaryCtaHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-accent px-7 py-4 text-sm font-bold text-navy-dark shadow-md transition hover:bg-amber-400 sm:text-base"
                >
                  <span>{current.primaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-xs transition hover:bg-white/20 sm:text-base"
                >
                  <Phone className="h-4 w-4 text-amber-accent" />
                  <span>{current.secondaryCtaLabel}</span>
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Trust Strip + Slide Controls */}
        <div className="mt-12 flex flex-col justify-between gap-5 border-t border-white/15 pt-6 sm:flex-row sm:items-center">
          <div className="grid grid-cols-1 gap-3 text-sm text-slate-200 sm:grid-cols-3 sm:gap-6">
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
              <span>Vimal Nagar, Kamta • Lucknow</span>
            </div>
          </div>

          {slides.length > 1 && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous banner"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-1.5">
                {slides.map((s, index) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show banner ${index + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? "w-6 bg-amber-accent"
                        : "w-2 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next banner"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
