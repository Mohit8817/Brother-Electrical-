import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/site";

export function FinalCtaSection({
  title = "Need Electrical or Plumbing Assistance?",
  subtitle = "Get professional home maintenance support in Lucknow.",
  whatsappMessage,
}: {
  title?: string;
  subtitle?: string;
  whatsappMessage?: string;
}) {
  return (
    <section className="bg-navy py-16 text-white">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base text-slate-200 sm:text-lg">
          {subtitle}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-2.5 rounded-lg bg-amber-accent px-6 py-3.5 text-sm font-bold text-navy-dark shadow-sm transition hover:bg-amber-400"
          >
            <Phone className="h-4 w-4" />
            <span>Call Now</span>
          </a>
          <a
            href={getWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-lg bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </section>
  );
}
