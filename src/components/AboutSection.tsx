import { ScrollReveal } from "@/components/ScrollReveal";
import type { Dictionary } from "@/i18n/types";

interface AboutSectionProps {
  dict: Dictionary;
}

export function AboutSection({ dict }: AboutSectionProps) {
  return (
    <section id="about" className="border-border bg-surface border-b py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Narrative column */}
          <ScrollReveal className="lg:col-span-6">
            <div className="text-ink-muted mb-3 flex items-center gap-3 text-xs font-medium">
              <span className="font-mono-tech text-accent">{dict.about.sectionIndex}</span>
              <span className="bg-border-strong h-px w-8" aria-hidden="true" />
              <span className="tracking-[0.06em] uppercase">{dict.about.eyebrow}</span>
            </div>

            <h2 className="text-ink text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
              {dict.about.title}
            </h2>

            <p className="text-ink-muted mt-6 text-sm leading-relaxed sm:text-[15px]">
              {dict.about.bodyParagraph1}
            </p>
            <p className="text-ink-muted mt-4 text-sm leading-relaxed sm:text-[15px]">
              {dict.about.bodyParagraph2}
            </p>

            {/* Editorial pull-quote */}
            <blockquote className="border-accent mt-8 border-s-2 ps-5">
              <p className="font-editorial-quote text-ink text-lg leading-relaxed font-normal sm:text-xl">
                {dict.about.pullQuote}
              </p>
              <footer className="text-ink-muted mt-2 text-xs font-medium">
                {dict.about.pullQuoteAttrib}
              </footer>
            </blockquote>

            {/* Sub-KPI ledger */}
            <div className="border-border bg-ground mt-10 grid grid-cols-3 border">
              {dict.about.kpiStrip.map((item, idx) => (
                <div key={item.label} className={`p-4 ${idx > 0 ? "border-border border-s" : ""}`}>
                  <div className="font-mono-tech text-ink text-xl font-semibold sm:text-2xl">
                    {item.value}
                  </div>
                  <div className="text-ink-muted mt-1 text-[11px] leading-snug">{item.label}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Architectural photograph + EPC phases */}
          <ScrollReveal delayMs={80} className="lg:col-span-6">
            <div className="border-border bg-ground overflow-hidden border">
              <div className="aspect-[16/10] w-full">
                <img
                  src="/images/about-engineering.jpg"
                  alt={dict.about.imageAlt}
                  width={1200}
                  height={750}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="border-border bg-surface font-mono-tech text-ink-muted border-t px-4 py-2.5 text-[11px]">
                {dict.about.imageCaption}
              </div>
            </div>

            {/* 4-Phase EPC Lifecycle Ledger */}
            <div className="border-border bg-ground mt-8 border">
              <div className="border-border bg-surface-muted text-ink border-b px-5 py-3 text-xs font-semibold">
                {dict.about.phasesLabel}
              </div>
              <ol className="divide-border divide-y">
                {dict.about.phases.map((phase) => (
                  <li key={phase.step} className="grid grid-cols-12 gap-4 px-5 py-4">
                    <div className="col-span-2 flex flex-col justify-start">
                      <span className="font-mono-tech text-accent text-sm font-semibold">
                        {phase.step}
                      </span>
                      <span className="font-mono-tech text-ink-muted mt-1 text-[10px]">
                        {phase.duration}
                      </span>
                    </div>
                    <div className="col-span-10">
                      <h3 className="text-ink text-sm font-semibold">{phase.title}</h3>
                      <p className="text-ink-muted mt-1 text-xs leading-relaxed">{phase.summary}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
