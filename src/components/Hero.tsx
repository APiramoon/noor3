import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PlaceholderBadge } from "@/components/PlaceholderBadge";
import type { Dictionary } from "@/i18n/types";

interface HeroProps {
  dict: Dictionary;
}

export function Hero({ dict }: HeroProps) {
  return (
    <section id="top" className="border-border bg-ground bg-architectural-grid relative border-b">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Top datum bar */}
        <div className="border-border text-ink-muted flex flex-wrap items-center justify-between gap-3 border-b py-3 text-[11px] font-medium">
          <div className="flex items-center gap-3">
            <span className="bg-accent inline-flex h-2 w-2" aria-hidden="true" />
            <span className="tracking-[0.06em] uppercase">{dict.hero.eyebrow}</span>
            <PlaceholderBadge label={dict.common.placeholderBadge} />
          </div>
          <span className="font-mono-tech tracking-[0.08em]">{dict.hero.codeTag}</span>
        </div>

        {/* Main editorial grid */}
        <div className="grid gap-10 py-10 lg:grid-cols-12 lg:items-end lg:gap-12 lg:py-14">
          <div className="lg:col-span-8">
            <h1 className="text-ink text-3xl leading-[1.18] font-semibold tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.14]">
              <span className="block">{dict.hero.titleLine1}</span>
              <span className="text-accent mt-1 block">{dict.hero.titleLine2}</span>
            </h1>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-4">
            <p className="text-ink-muted text-sm leading-relaxed sm:text-[15px]">
              {dict.hero.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="bg-accent text-accent-ink hover:bg-accent-hover inline-flex h-11 items-center gap-2 px-5 text-sm font-semibold transition-colors"
              >
                <span>{dict.hero.primaryCta}</span>
                <ArrowUpRight
                  className="h-4 w-4 rtl:-scale-x-100"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>
              <a
                href="#projects"
                className="border-border-strong bg-surface text-ink hover:border-ink inline-flex h-11 items-center gap-2 border px-5 text-sm font-medium transition-colors"
              >
                <span>{dict.hero.secondaryCta}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Framed architectural hero photograph */}
        <div className="pb-10 lg:pb-12">
          <div className="border-border bg-surface relative overflow-hidden border">
            <div className="aspect-[16/9] w-full sm:aspect-[21/9]">
              <img
                src="/images/hero-solar-array.jpg"
                alt={dict.hero.imageAlt}
                width={1600}
                height={686}
                fetchPriority="high"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Technical caption bar anchored cleanly below photo */}
            <div className="border-border bg-surface flex flex-wrap items-center justify-between gap-4 border-t px-4 py-3 sm:px-6">
              <div className="text-ink-muted flex items-center gap-3 text-xs">
                <span className="font-mono-tech text-ink">{dict.hero.imageCaption}</span>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 text-xs">
                  <span className="bg-accent h-1.5 w-1.5" aria-hidden="true" />
                  <span className="text-ink-muted">{dict.hero.telemetryLabel}:</span>
                  <span className="font-mono-tech text-ink font-semibold">
                    {dict.hero.telemetryValue}
                  </span>
                </div>
                <a
                  href="#services"
                  className="text-ink-muted hover:text-accent hidden items-center gap-1.5 text-xs font-medium transition-colors sm:inline-flex"
                >
                  <span>{dict.hero.scrollPrompt}</span>
                  <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
