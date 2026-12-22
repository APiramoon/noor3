import { Award, Cpu, Leaf, Shield } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { Dictionary } from "@/i18n/types";

interface StandardsSectionProps {
  dict: Dictionary;
}

const pillarIcons: Record<string, typeof Leaf> = {
  environment: Leaf,
  compliance: Shield,
  efficiency: Cpu,
  experience: Award,
};

export function StandardsSection({ dict }: StandardsSectionProps) {
  return (
    <section id="standards" className="border-border bg-ground border-b py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <ScrollReveal className="border-border mb-12 grid gap-6 border-b pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="text-ink-muted mb-3 flex items-center gap-3 text-xs font-medium">
              <span className="font-mono-tech text-accent">{dict.standards.sectionIndex}</span>
              <span className="bg-border-strong h-px w-8" aria-hidden="true" />
              <span className="tracking-[0.06em] uppercase">{dict.standards.eyebrow}</span>
            </div>
            <h2 className="text-ink text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
              {dict.standards.title}
            </h2>
          </div>
          <p className="text-ink-muted text-sm leading-relaxed lg:col-span-5">
            {dict.standards.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* LCOE cost reduction architectural callout */}
          <ScrollReveal className="border-border bg-surface flex flex-col justify-between border p-8 lg:col-span-4">
            <div>
              <span className="font-mono-tech text-accent text-[11px] font-medium">
                BENCHMARK · LCOE
              </span>
              <div className="font-mono-tech text-ink mt-6 text-6xl font-semibold tracking-tight sm:text-7xl">
                {dict.standards.lcoeHighlightValue}
              </div>
              <h3 className="text-ink mt-4 text-lg font-semibold">
                {dict.standards.lcoeHighlightLabel}
              </h3>
            </div>
            <p className="border-border text-ink-muted mt-8 border-t pt-4 text-xs leading-relaxed">
              {dict.standards.lcoeHighlightNote}
            </p>
          </ScrollReveal>

          {/* 4-pillar hairline grid */}
          <div className="border-border bg-border grid grid-cols-1 gap-px border sm:grid-cols-2 lg:col-span-8">
            {dict.standards.pillars.map((pillar, index) => {
              const Icon = pillarIcons[pillar.id] ?? Shield;
              return (
                <ScrollReveal
                  key={pillar.id}
                  delayMs={index * 50}
                  className="bg-surface flex flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="border-border bg-ground text-accent flex h-9 w-9 items-center justify-center border">
                        <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <span className="font-mono-tech text-ink text-xs font-semibold">
                        {pillar.metric}
                      </span>
                    </div>
                    <h3 className="text-ink mt-5 text-base font-semibold">{pillar.title}</h3>
                    <p className="text-ink-muted mt-2 text-xs leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="font-mono-tech text-ink-muted mt-6 text-[10px]">
                    {pillar.code}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* Certifications strip */}
        <div className="border-border bg-surface mt-10 border">
          <div className="border-border bg-surface-muted text-ink border-b px-5 py-3 text-xs font-semibold">
            {dict.standards.certsLabel}
          </div>
          <div className="divide-border grid grid-cols-1 divide-y sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
            {dict.standards.certs.map((cert, index) => (
              <div
                key={cert.code}
                className={`sm:border-border px-5 py-5 sm:border-b lg:border-b-0 ${
                  index > 0 ? "lg:border-border lg:border-s" : ""
                } ${index % 2 === 1 ? "sm:border-border sm:border-s" : ""} ${
                  index >= 2 ? "sm:border-b-0" : ""
                }`}
              >
                <div className="font-mono-tech text-accent text-sm font-semibold">{cert.code}</div>
                <div className="text-ink mt-1 text-xs font-semibold">{cert.title}</div>
                <div className="text-ink-muted mt-1 text-[11px]">{cert.scope}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
