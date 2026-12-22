import { ArrowUpRight, Compass, Grid3X3, Hammer, Layers, Mountain, Truck } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SERVICE_ASSETS } from "@/data/placeholders";
import type { Dictionary } from "@/i18n/types";

interface ServicesSectionProps {
  dict: Dictionary;
}

const iconMap = {
  grid: Grid3X3,
  layers: Layers,
  mountain: Mountain,
  truck: Truck,
  compass: Compass,
  hammer: Hammer,
};

export function ServicesSection({ dict }: ServicesSectionProps) {
  return (
    <section id="services" className="border-border bg-ground border-b py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section header */}
        <ScrollReveal className="border-border mb-12 grid gap-6 border-b pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="text-ink-muted mb-3 flex items-center gap-3 text-xs font-medium">
              <span className="font-mono-tech text-accent">{dict.services.sectionIndex}</span>
              <span className="bg-border-strong h-px w-8" aria-hidden="true" />
              <span className="tracking-[0.06em] uppercase">{dict.services.eyebrow}</span>
            </div>
            <h2 className="text-ink text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
              {dict.services.title}
            </h2>
          </div>
          <p className="text-ink-muted text-sm leading-relaxed lg:col-span-5">
            {dict.services.subtitle}
          </p>
        </ScrollReveal>

        {/* Hairline 3x2 engineering grid */}
        <div className="border-border bg-border grid grid-cols-1 gap-px border md:grid-cols-2 lg:grid-cols-3">
          {dict.services.items.map((service, index) => {
            const asset = SERVICE_ASSETS.find((entry) => entry.id === service.id);
            const Icon = asset ? iconMap[asset.iconKey] : Grid3X3;

            return (
              <ScrollReveal
                key={service.id}
                delayMs={index * 50}
                className="group bg-surface flex flex-col"
              >
                {/* Framed photography */}
                <div className="border-border bg-surface-muted relative aspect-[16/10] w-full overflow-hidden border-b">
                  {asset && (
                    <img
                      src={asset.image}
                      alt={service.imageAlt}
                      width={800}
                      height={500}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  )}
                  <div className="border-border bg-surface/95 text-ink absolute start-3 top-3 inline-flex items-center gap-2 border px-2.5 py-1 text-[11px] font-medium">
                    <Icon
                      className="text-accent h-3.5 w-3.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono-tech">{service.code}</span>
                  </div>
                </div>

                {/* Editorial body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-ink text-lg font-semibold tracking-tight">
                      {service.title}
                    </h3>
                    <span className="font-mono-tech border-border bg-surface-muted text-ink-muted shrink-0 border px-2 py-0.5 text-[11px]">
                      {service.tolerance}
                    </span>
                  </div>

                  <p className="text-ink-muted mt-3 flex-1 text-sm leading-relaxed">
                    {service.description}
                  </p>

                  <div className="border-border mt-6 border-t pt-4">
                    <div className="text-ink-muted text-[11px] font-medium">
                      {dict.services.specLabel}
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-3">
                      <span className="text-ink text-xs font-semibold">{service.deliverable}</span>
                      <a
                        href="#contact"
                        className="text-accent hover:text-accent-hover inline-flex shrink-0 items-center gap-1 text-xs font-medium transition-colors"
                      >
                        <ArrowUpRight
                          className="h-4 w-4 rtl:-scale-x-100"
                          strokeWidth={1.85}
                          aria-hidden="true"
                        />
                        <span className="sr-only">{dict.services.ctaLabel}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
