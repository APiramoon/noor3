import { AlertTriangle, ArrowUpRight, PhoneCall } from "lucide-react";
import { brandConfig } from "@/config/brand";
import type { Dictionary } from "@/i18n/types";

interface EmergencyBannerProps {
  dict: Dictionary;
}

export function EmergencyBanner({ dict }: EmergencyBannerProps) {
  return (
    <section
      id="emergency"
      className="border-b border-[var(--color-emergency-border)] bg-[var(--color-emergency-bg)] text-[var(--color-emergency-ink)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 border border-[var(--color-emergency-accent)]/50 bg-[var(--color-emergency-accent)]/15 px-3 py-1 text-[11px] font-semibold tracking-wider text-[var(--color-emergency-accent)] uppercase">
              <AlertTriangle className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              <span>{dict.emergency.eyebrow}</span>
            </div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {dict.emergency.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-emergency-muted)]">
              {dict.emergency.description}
            </p>
          </div>

          <div className="flex flex-col gap-5 border border-[var(--color-emergency-border)] bg-black/20 p-6 lg:col-span-5">
            <div className="grid grid-cols-2 gap-4 border-b border-[var(--color-emergency-border)] pb-4">
              <div>
                <div className="text-[11px] text-[var(--color-emergency-muted)]">
                  {dict.emergency.hotlineLabel}
                </div>
                <a
                  href={`tel:${brandConfig.contact.emergencyPhone.replace(/\s+/g, "")}`}
                  className="font-mono-tech mt-1 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-emergency-accent)] hover:underline"
                  dir="ltr"
                >
                  <PhoneCall className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>{brandConfig.contact.emergencyPhone}</span>
                </a>
              </div>
              <div className="border-s border-[var(--color-emergency-border)] ps-4">
                <div className="text-[11px] text-[var(--color-emergency-muted)]">
                  {dict.emergency.responseWindow}
                </div>
                <div className="font-mono-tech mt-1 text-sm font-semibold text-[var(--color-emergency-ink)]">
                  {dict.emergency.responseValue}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`tel:${brandConfig.contact.emergencyPhone.replace(/\s+/g, "")}`}
                className="bg-accent text-accent-ink hover:bg-accent-hover inline-flex h-10 items-center gap-2 px-4 text-xs font-semibold transition-colors"
              >
                <PhoneCall className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                <span>{dict.emergency.cta}</span>
              </a>
              <a
                href="#contact"
                className="inline-flex h-10 items-center gap-1.5 border border-[var(--color-emergency-border)] px-4 text-xs font-medium text-[var(--color-emergency-ink)] transition-colors hover:border-[var(--color-emergency-accent)] hover:text-[var(--color-emergency-accent)]"
              >
                <span>{dict.emergency.secondaryCta}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 rtl:-scale-x-100"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
