"use client";

import * as React from "react";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { brandConfig } from "@/config/brand";
import {
  createInquirySchema,
  type InquiryApiResponse,
  type ServiceScopeValue,
} from "@/lib/inquiry-schema";
import type { Dictionary, Locale } from "@/i18n/types";

interface ContactSectionProps {
  locale: Locale;
  dict: Dictionary;
}

interface FormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  serviceScope: ServiceScopeValue;
  capacityMwp: string;
  location: string;
  message: string;
}

const initialFormState: FormState = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  serviceScope: "turnkey-epc",
  capacityMwp: "",
  location: "",
  message: "",
};

export function ContactSection({ locale, dict }: ContactSectionProps) {
  const [form, setForm] = React.useState<FormState>(initialFormState);
  const [fieldErrors, setFieldErrors] = React.useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [submitting, setSubmitting] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [confirmation, setConfirmation] = React.useState<InquiryApiResponse | null>(null);

  const schema = React.useMemo(
    () => createInquirySchema(dict.contact.validation),
    [dict.contact.validation]
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    setServerError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const parsed = schema.safeParse({ ...form, locale });
    if (!parsed.success) {
      const nextErrors: Partial<Record<keyof FormState, string>> = {};
      const flattened = parsed.error.flatten().fieldErrors;
      (Object.keys(flattened) as Array<keyof FormState>).forEach((key) => {
        const message = flattened[key]?.[0];
        if (message) nextErrors[key] = message;
      });
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setServerError(dict.contact.form.serverErrorFallback);
        return;
      }

      setConfirmation(data as InquiryApiResponse);
      setForm(initialFormState);
    } catch {
      setServerError(dict.contact.form.serverErrorFallback);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full border border-border bg-ground px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:border-accent focus:bg-surface";

  return (
    <section id="contact" className="border-border bg-ground border-b py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <ScrollReveal className="border-border mb-12 grid gap-6 border-b pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="text-ink-muted mb-3 flex items-center gap-3 text-xs font-medium">
              <span className="font-mono-tech text-accent">{dict.contact.sectionIndex}</span>
              <span className="bg-border-strong h-px w-8" aria-hidden="true" />
              <span className="tracking-[0.06em] uppercase">{dict.contact.eyebrow}</span>
            </div>
            <h2 className="text-ink text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
              {dict.contact.title}
            </h2>
          </div>
          <p className="text-ink-muted text-sm leading-relaxed lg:col-span-5">
            {dict.contact.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct channels ledger */}
          <ScrollReveal className="flex flex-col gap-6 lg:col-span-4">
            <div className="border-border bg-surface border">
              <div className="border-border bg-surface-muted text-ink border-b px-5 py-3 text-xs font-semibold">
                {dict.contact.directTitle}
              </div>
              <dl className="divide-border divide-y text-xs">
                <div className="flex items-start gap-3 px-5 py-4">
                  <Mail
                    className="text-accent mt-0.5 h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-ink-muted">{dict.contact.emailLabel}</dt>
                    <dd className="font-mono-tech text-ink mt-1 font-semibold" dir="ltr">
                      <a href={`mailto:${brandConfig.contact.email}`} className="hover:text-accent">
                        {brandConfig.contact.email}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3 px-5 py-4">
                  <Phone
                    className="text-accent mt-0.5 h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-ink-muted">{dict.contact.phoneLabel}</dt>
                    <dd className="font-mono-tech text-ink mt-1 font-semibold" dir="ltr">
                      {brandConfig.contact.corporatePhone}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3 px-5 py-4">
                  <Phone
                    className="text-accent mt-0.5 h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-ink-muted">{dict.contact.emergencyLabel}</dt>
                    <dd className="font-mono-tech text-accent mt-1 font-semibold" dir="ltr">
                      {brandConfig.contact.emergencyPhone}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3 px-5 py-4">
                  <MapPin
                    className="text-accent mt-0.5 h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-ink-muted">{dict.contact.hqLabel}</dt>
                    <dd className="text-ink mt-1 leading-relaxed font-medium">
                      {dict.contact.hqValue}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3 px-5 py-4">
                  <Clock
                    className="text-accent mt-0.5 h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-ink-muted">{dict.contact.hoursLabel}</dt>
                    <dd className="text-ink mt-1 leading-relaxed font-medium">
                      {dict.contact.hoursValue}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="border-border bg-surface-muted text-ink-muted border p-4 text-[11px] leading-relaxed">
              {dict.contact.placeholderNotice}
            </div>
          </ScrollReveal>

          {/* RFQ Form */}
          <ScrollReveal
            delayMs={80}
            className="border-border bg-surface border p-6 sm:p-8 lg:col-span-8"
          >
            {confirmation ? (
              <div className="flex flex-col items-start justify-center py-8">
                <div className="border-accent/40 bg-accent-soft text-accent flex h-12 w-12 items-center justify-center border">
                  <CheckCircle2 className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="text-ink mt-5 text-xl font-semibold">
                  {dict.contact.form.successTitle}
                </h3>
                <p className="text-ink-muted mt-2 max-w-xl text-sm">
                  {dict.contact.form.successBody}
                </p>

                <dl className="border-border bg-border mt-6 grid w-full max-w-xl grid-cols-1 gap-px border sm:grid-cols-2">
                  <div className="bg-ground p-4">
                    <dt className="text-ink-muted text-[11px]">
                      {dict.contact.form.referenceLabel}
                    </dt>
                    <dd className="font-mono-tech text-accent mt-1 text-sm font-semibold" dir="ltr">
                      {confirmation.referenceId}
                    </dd>
                  </div>
                  <div className="bg-ground p-4">
                    <dt className="text-ink-muted text-[11px]">
                      {dict.contact.form.receivedAtLabel}
                    </dt>
                    <dd className="font-mono-tech text-ink mt-1 text-xs font-medium" dir="ltr">
                      {confirmation.receivedAt}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setConfirmation(null)}
                  className="border-border-strong bg-ground text-ink hover:border-accent hover:text-accent mt-8 border px-5 py-2.5 text-xs font-semibold transition-colors"
                >
                  {dict.contact.form.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {Object.keys(fieldErrors).length > 0 && (
                  <div
                    role="alert"
                    className="border-accent/50 bg-accent-soft text-ink border px-4 py-3 text-xs font-medium"
                  >
                    {dict.contact.form.validationErrorTitle}
                  </div>
                )}

                {serverError && (
                  <div
                    role="alert"
                    className="border-accent bg-accent-soft text-ink border px-4 py-3 text-xs"
                  >
                    <strong className="font-semibold">{dict.contact.form.serverErrorTitle}:</strong>{" "}
                    {serverError}
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="text-ink mb-1.5 block text-xs font-semibold"
                    >
                      {dict.contact.form.fullName} *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder={dict.contact.form.fullNamePlaceholder}
                      className={inputClass}
                      aria-invalid={Boolean(fieldErrors.fullName)}
                    />
                    {fieldErrors.fullName && (
                      <p className="text-accent mt-1 text-[11px]">{fieldErrors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="text-ink mb-1.5 block text-xs font-semibold"
                    >
                      {dict.contact.form.company} *
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      required
                      value={form.company}
                      onChange={handleChange}
                      placeholder={dict.contact.form.companyPlaceholder}
                      className={inputClass}
                      aria-invalid={Boolean(fieldErrors.company)}
                    />
                    {fieldErrors.company && (
                      <p className="text-accent mt-1 text-[11px]">{fieldErrors.company}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="text-ink mb-1.5 block text-xs font-semibold">
                      {dict.contact.form.email} *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      dir="ltr"
                      value={form.email}
                      onChange={handleChange}
                      placeholder={dict.contact.form.emailPlaceholder}
                      className={inputClass}
                      aria-invalid={Boolean(fieldErrors.email)}
                    />
                    {fieldErrors.email && (
                      <p className="text-accent mt-1 text-[11px]">{fieldErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="text-ink mb-1.5 block text-xs font-semibold">
                      {dict.contact.form.phone} *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      dir="ltr"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder={dict.contact.form.phonePlaceholder}
                      className={inputClass}
                      aria-invalid={Boolean(fieldErrors.phone)}
                    />
                    {fieldErrors.phone && (
                      <p className="text-accent mt-1 text-[11px]">{fieldErrors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div className="sm:col-span-1">
                    <label
                      htmlFor="serviceScope"
                      className="text-ink mb-1.5 block text-xs font-semibold"
                    >
                      {dict.contact.form.serviceScope} *
                    </label>
                    <select
                      id="serviceScope"
                      name="serviceScope"
                      value={form.serviceScope}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      {dict.contact.form.serviceScopeOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="capacityMwp"
                      className="text-ink mb-1.5 block text-xs font-semibold"
                    >
                      {dict.contact.form.capacityMwp}
                    </label>
                    <input
                      id="capacityMwp"
                      name="capacityMwp"
                      type="text"
                      dir="ltr"
                      value={form.capacityMwp}
                      onChange={handleChange}
                      placeholder={dict.contact.form.capacityPlaceholder}
                      className={`${inputClass} font-mono-tech`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="location"
                      className="text-ink mb-1.5 block text-xs font-semibold"
                    >
                      {dict.contact.form.location}
                    </label>
                    <input
                      id="location"
                      name="location"
                      type="text"
                      value={form.location}
                      onChange={handleChange}
                      placeholder={dict.contact.form.locationPlaceholder}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="text-ink mb-1.5 block text-xs font-semibold">
                    {dict.contact.form.message} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder={dict.contact.form.messagePlaceholder}
                    className={inputClass}
                    aria-invalid={Boolean(fieldErrors.message)}
                  />
                  {fieldErrors.message && (
                    <p className="text-accent mt-1 text-[11px]">{fieldErrors.message}</p>
                  )}
                </div>

                <div className="flex items-center justify-end pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-accent text-accent-ink hover:bg-accent-hover inline-flex h-11 items-center gap-2 px-6 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send
                      className="h-4 w-4 rtl:-scale-x-100"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>
                      {submitting ? dict.contact.form.submitting : dict.contact.form.submit}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
