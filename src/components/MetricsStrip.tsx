import { ScrollReveal } from "@/components/ScrollReveal";
import type { Dictionary } from "@/i18n/types";

interface MetricsStripProps {
  dict: Dictionary;
}

export function MetricsStrip({ dict }: MetricsStripProps) {
  return (
    <section aria-label={dict.metrics.sectionLabel} className="border-border bg-surface border-b">
      <div className="mx-auto max-w-[1440px]">
        <div className="divide-border grid grid-cols-1 divide-y sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {dict.metrics.items.map((metric, index) => (
            <ScrollReveal
              key={metric.id}
              delayMs={index * 60}
              className={`sm:border-border px-6 py-8 sm:border-b lg:border-b-0 lg:px-8 lg:py-10 ${
                index > 0 ? "lg:border-border lg:border-s" : ""
              } ${index % 2 === 1 ? "sm:border-border sm:border-s" : ""} ${
                index >= 2 ? "sm:border-b-0" : ""
              }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono-tech text-ink text-3xl font-semibold tracking-tight sm:text-4xl">
                  {metric.value}
                </span>
                <span className="font-mono-tech border-border bg-surface-muted text-ink-muted border px-2 py-0.5 text-[11px] font-medium">
                  {metric.unit}
                </span>
              </div>
              <p className="text-ink mt-3 text-sm font-semibold">{metric.label}</p>
              <p className="text-ink-muted mt-1 text-xs">{metric.note}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
