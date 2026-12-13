"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type CategorySlug,
} from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";
import { getWhatsAppUrl } from "@/data/site";

export function ServicesCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | CategorySlug
  >("all");

  const visibleCategories =
    selectedCategory === "all"
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((c) => c.slug === selectedCategory);

  return (
    <div>
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2.5 border-b border-slate-200 pb-6">
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
            selectedCategory === "all"
              ? "bg-navy text-white"
              : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          All Services ({SERVICES.length})
        </button>
        {SERVICE_CATEGORIES.map((cat) => {
          const count = SERVICES.filter(
            (s) => s.categorySlug === cat.slug
          ).length;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                selectedCategory === cat.slug
                  ? "bg-navy text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {cat.title} ({count})
            </button>
          );
        })}
      </div>

      {/* Category Sections */}
      <div className="mt-10 space-y-16">
        {visibleCategories.map((category) => {
          const categoryServices = SERVICES.filter(
            (s) => s.categorySlug === category.slug
          );

          return (
            <section key={category.slug} id={category.slug}>
              <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                    {category.accentLabel}
                  </span>
                  <h2 className="mt-1 font-heading text-2xl font-bold text-navy sm:text-3xl">
                    {category.title}{" "}
                    <span className="text-lg font-semibold text-slate-500 sm:text-xl">
                      ({category.hindiTitle})
                    </span>
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                    {category.shortDescription}
                  </p>
                </div>
                <Link
                  href={`/services/${category.slug}`}
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-brand-blue hover:text-navy"
                >
                  <span>Category Overview</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {categoryServices.map((service) => (
                  <article
                    key={service.slug}
                    className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute left-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 text-navy shadow-xs">
                        <ServiceIcon name={service.iconName} className="h-4 w-4" />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs font-semibold text-brand-blue">
                        {service.hindiTitle}
                      </p>
                      <h3 className="mt-1 font-heading text-lg font-bold text-navy">
                        <Link
                          href={`/services/${service.slug}`}
                          className="hover:text-brand-blue"
                        >
                          {service.title}
                        </Link>
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                        {service.shortDescription}
                      </p>

                      <div className="mt-5 flex items-center gap-2.5 border-t border-slate-100 pt-4">
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-navy px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-navy-light"
                        >
                          <span>View Details</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <a
                          href={getWhatsAppUrl(
                            `Hello, I would like to book "${service.title}" in Lucknow.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-600 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Book</span>
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
