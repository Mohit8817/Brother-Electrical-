import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  getAllDetailSlugs,
  getCategoryBySlug,
  getRelatedServices,
  getServiceBySlug,
  getServicesByCategory,
} from "@/data/services";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/site";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { ServiceIcon } from "@/components/ServiceIcon";

export async function generateStaticParams() {
  return getAllDetailSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (service) {
    return {
      title: `${service.title} in Lucknow`,
      description: `${service.shortDescription} Book trusted ${service.title.toLowerCase()} in Lucknow with ${SITE_CONFIG.businessName}.`,
      keywords: service.seoKeywords,
    };
  }

  const category = getCategoryBySlug(slug);
  if (category) {
    return {
      title: `${category.title} in Lucknow`,
      description: category.shortDescription,
    };
  }

  return { title: "Service Not Found" };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  const category = getCategoryBySlug(slug);

  if (!service && !category) {
    notFound();
  }

  const isCategory = Boolean(category && !service);
  const title = service ? service.title : category!.title;
  const hindiTitle = service ? service.hindiTitle : category!.hindiTitle;
  const shortDescription = service
    ? service.shortDescription
    : category!.shortDescription;
  const fullDescription = service
    ? service.fullDescription
    : category!.fullDescription;
  const image = service ? service.image : category!.image;
  const whatWeOffer = service ? service.whatWeOffer : category!.whatWeOffer;
  const commonProblems = service
    ? service.commonProblems
    : category!.commonProblems;
  const processSteps = service ? service.processSteps : category!.processSteps;

  const categoryServices = isCategory
    ? getServicesByCategory(category!.slug)
    : [];

  const relatedServices = service
    ? getRelatedServices(service.relatedSlugs)
    : getServicesByCategory(category!.slug).slice(0, 3);

  const whatsappMsg = `Hello Brother Electrical & Plumbing Services, I need "${title}" service in Lucknow. Please share visit availability.`;

  return (
    <>
      {/* Service Hero */}
      <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 sm:text-sm"
          >
            <Link href="/" className="hover:text-navy">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/services" className="hover:text-navy">
              Services
            </Link>
            {service && (
              <>
                <ChevronRight className="h-3.5 w-3.5" />
                <Link
                  href={`/services/${service.categorySlug}`}
                  className="hover:text-navy"
                >
                  {service.categoryTitle}
                </Link>
              </>
            )}
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-navy">{title}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-brand-blue">
                {hindiTitle} • Lucknow
              </span>
              <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-5xl">
                {title} in Lucknow
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {shortDescription}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-accent px-5 py-3 text-sm font-bold text-navy-dark shadow-xs transition hover:bg-amber-400"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
                <a
                  href={getWhatsAppUrl(whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <Link
                  href={`/contact?service=${encodeURIComponent(title)}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-navy/25 bg-white px-5 py-3 text-sm font-bold text-navy transition hover:bg-slate-50"
                >
                  <span>Request a Visit</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-md">
                <Image
                  src={image}
                  alt={`${title} in Lucknow`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-surface py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Details */}
            <div className="space-y-10 lg:col-span-8">
              {/* Description */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="font-heading text-2xl font-bold text-navy">
                  About This Service
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {fullDescription}
                </p>
              </div>

              {/* What We Offer */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="font-heading text-2xl font-bold text-navy">
                  What We Offer
                </h2>
                <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                  {whatWeOffer.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-surface p-3.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Common Problems */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="font-heading text-2xl font-bold text-navy">
                  Common Problems We Solve
                </h2>
                <ul className="mt-4 space-y-3">
                  {commonProblems.map((prob) => (
                    <li
                      key={prob}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 sm:text-base"
                    >
                      <AlertCircle className="mt-1 h-4 w-4 shrink-0 text-amber-dark" />
                      <span>{prob}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Service Process */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="font-heading text-2xl font-bold text-navy">
                  Our Service Process
                </h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {processSteps.map((step, index) => (
                    <div
                      key={step}
                      className="rounded-xl border border-slate-200 bg-surface p-4"
                    >
                      <span className="inline-block rounded bg-navy px-2.5 py-0.5 text-xs font-bold text-amber-accent">
                        Step 0{index + 1}
                      </span>
                      <p className="mt-2 text-sm font-medium text-slate-700">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* If Category Page, list all individual services in this category */}
              {isCategory && categoryServices.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                  <h2 className="font-heading text-2xl font-bold text-navy">
                    Services Included Under {title}
                  </h2>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {categoryServices.map((item) => (
                      <Link
                        key={item.slug}
                        href={`/services/${item.slug}`}
                        className="group flex items-start gap-3.5 rounded-xl border border-slate-200 bg-surface p-4 transition hover:border-brand-blue hover:bg-white"
                      >
                        <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy text-amber-accent">
                          <ServiceIcon name={item.iconName} className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-heading text-base font-bold text-navy group-hover:text-brand-blue">
                            {item.title}
                          </h3>
                          <p className="text-xs font-medium text-slate-500">
                            {item.hindiTitle}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {item.shortDescription}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                <div className="rounded-2xl border border-slate-200 bg-navy p-6 text-white shadow-sm">
                  <h3 className="font-heading text-xl font-bold">
                    Book {title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-200">
                    Serving residential &amp; commercial enquiries across
                    Lucknow. Confirm visit availability directly with our team.
                  </p>
                  <div className="mt-5 space-y-3">
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber-accent px-4 py-3 text-sm font-bold text-navy-dark transition hover:bg-amber-400"
                    >
                      <Phone className="h-4 w-4" />
                      <span>Call {SITE_CONFIG.phoneDisplay}</span>
                    </a>
                    <a
                      href={getWhatsAppUrl(whatsappMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                    <Link
                      href={`/contact?service=${encodeURIComponent(title)}`}
                      className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                    >
                      <span>Fill Online Enquiry Form</span>
                    </Link>
                  </div>
                </div>

                {/* Related Services */}
                {relatedServices.length > 0 && (
                  <div className="rounded-2xl border border-slate-200 bg-white p-6">
                    <h3 className="font-heading text-lg font-bold text-navy">
                      Related Services
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {relatedServices.map((rel) => (
                        <li key={rel.slug}>
                          <Link
                            href={`/services/${rel.slug}`}
                            className="group flex items-center justify-between rounded-lg border border-slate-100 bg-surface px-3.5 py-2.5 text-sm font-semibold text-navy transition hover:border-blue-200 hover:bg-blue-50/40"
                          >
                            <span>{rel.title}</span>
                            <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand-blue" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <FinalCtaSection whatsappMessage={whatsappMsg} />
    </>
  );
}
