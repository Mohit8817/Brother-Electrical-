"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import {
  LUCKNOW_LOCALITIES,
  SITE_CONFIG,
  getWhatsAppUrl,
} from "@/data/site";
import { SERVICES } from "@/data/services";

interface FormState {
  fullName: string;
  mobile: string;
  service: string;
  locality: string;
  description: string;
}

interface FormErrors {
  fullName?: string;
  mobile?: string;
  service?: string;
  locality?: string;
  description?: string;
}

export function ContactForm({ initialService = "" }: { initialService?: string }) {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service") || initialService;

  const [form, setForm] = useState<FormState>({
    fullName: "",
    mobile: "",
    service: serviceParam,
    locality: "",
    description: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const cleanPhone = form.mobile.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      nextErrors.mobile = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!form.service) {
      nextErrors.service = "Please select the service you need.";
    }
    if (!form.locality) {
      nextErrors.locality = "Please select your Lucknow locality.";
    }
    if (form.description.trim().length < 8) {
      nextErrors.description =
        "Please briefly describe the issue or work required.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData({ ...form });
    }, 250);
  };

  const buildEnquiryMessage = (data: FormState) =>
    `Hello Brother Electrical & Plumbing Services,\nI would like to request a service visit in Lucknow:\n• Name: ${data.fullName}\n• Mobile: ${data.mobile}\n• Service: ${data.service}\n• Locality: ${data.locality}\n• Details: ${data.description}`;

  if (submittedData) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
          <div>
            <h3 className="font-heading text-xl font-bold text-navy">
              Enquiry Ready to Send
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              Your service details have been validated for{" "}
              <span className="font-semibold">{submittedData.locality}</span>.
              Because this website does not store enquiries in an online
              database, please tap{" "}
              <span className="font-semibold">Send on WhatsApp</span> or{" "}
              <span className="font-semibold">Call Now</span> below to confirm
              technician availability directly with our Lucknow team.
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-emerald-200 bg-white p-4 text-sm text-slate-700">
          <p>
            <span className="font-semibold text-navy">Name:</span>{" "}
            {submittedData.fullName}
          </p>
          <p className="mt-1">
            <span className="font-semibold text-navy">Mobile:</span>{" "}
            {submittedData.mobile}
          </p>
          <p className="mt-1">
            <span className="font-semibold text-navy">Service:</span>{" "}
            {submittedData.service}
          </p>
          <p className="mt-1">
            <span className="font-semibold text-navy">Locality:</span>{" "}
            {submittedData.locality}, Lucknow
          </p>
          <p className="mt-1">
            <span className="font-semibold text-navy">Problem:</span>{" "}
            {submittedData.description}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={getWhatsAppUrl(buildEnquiryMessage(submittedData))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Send on WhatsApp</span>
          </a>
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-navy-light"
          >
            <Phone className="h-4 w-4 text-amber-accent" />
            <span>Call {SITE_CONFIG.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmittedData(null)}
            className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  const electricalServices = SERVICES.filter(
    (s) => s.categorySlug === "electrical-work"
  );
  const plumbingServices = SERVICES.filter(
    (s) => s.categorySlug === "plumbing-work"
  );
  const otherServices = SERVICES.filter(
    (s) => s.categorySlug === "other-maintenance"
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-sm font-semibold text-navy"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            placeholder="e.g. Amit Shukla"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
          />
          {errors.fullName && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="mobile"
            className="mb-1.5 block text-sm font-semibold text-navy"
          >
            Mobile Number <span className="text-red-600">*</span>
          </label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            placeholder="10-digit mobile number"
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
          />
          {errors.mobile && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>{errors.mobile}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="service"
            className="mb-1.5 block text-sm font-semibold text-navy"
          >
            Select Service <span className="text-red-600">*</span>
          </label>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
          >
            <option value="">Choose a service...</option>
            <optgroup label="Electrical Work (बिजली का काम)">
              {electricalServices.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
            </optgroup>
            <optgroup label="Plumbing Work (प्लंबिंग के काम)">
              {plumbingServices.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
            </optgroup>
            <optgroup label="Other Maintenance Work">
              {otherServices.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
            </optgroup>
          </select>
          {errors.service && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>{errors.service}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="locality"
            className="mb-1.5 block text-sm font-semibold text-navy"
          >
            Your Locality in Lucknow <span className="text-red-600">*</span>
          </label>
          <select
            id="locality"
            name="locality"
            value={form.locality}
            onChange={(e) => setForm({ ...form, locality: e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
          >
            <option value="">Select locality...</option>
            {LUCKNOW_LOCALITIES.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
            <option value="Other Locality in Lucknow">
              Other Locality in Lucknow
            </option>
          </select>
          {errors.locality && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>{errors.locality}</span>
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="description"
          className="mb-1.5 block text-sm font-semibold text-navy"
        >
          Describe Your Problem <span className="text-red-600">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          placeholder="e.g. Bathroom geyser installation, ceiling fan regulator replacement, or kitchen sink pipe leakage..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
        />
        {errors.description && (
          <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
            <AlertCircle className="h-3.5 w-3.5" />
            <span>{errors.description}</span>
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber-accent px-6 py-3.5 text-sm font-bold text-navy-dark shadow-xs transition hover:bg-amber-400 disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-4 w-4" />
        <span>{isSubmitting ? "Preparing Enquiry..." : "Request a Service"}</span>
      </button>
    </form>
  );
}
