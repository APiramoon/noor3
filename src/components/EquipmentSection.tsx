import { CheckCircle2, ShieldCheck, Wrench } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { Dictionary } from "@/i18n/types";

interface EquipmentSectionProps {
  dict: Dictionary;
}

export function EquipmentSection({ dict }: EquipmentSectionProps) {
  return (
    <section id="equipment" className="border-border bg-ground border-b py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <ScrollReveal className="border-border mb-12 grid gap-6 border-b pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="text-ink-muted mb-3 flex items-center gap-3 text-xs font-medium">
              <span className="font-mono-tech text-accent">{dict.equipment.sectionIndex}</span>
              <span className="bg-border-strong h-px w-8" aria-hidden="true" />
              <span className="tracking-[0.06em] uppercase">{dict.equipment.eyebrow}</span>
            </div>
            <h2 className="text-ink text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
              {dict.equipment.title}
            </h2>
          </div>
          <p className="text-ink-muted text-sm leading-relaxed lg:col-span-5">
            {dict.equipment.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Fleet inventory table */}
          <ScrollReveal className="lg:col-span-7">
            <div className="border-border bg-surface overflow-x-auto border">
              <table className="w-full min-w-[580px] border-collapse text-start text-sm">
                <thead>
                  <tr className="border-border bg-surface-muted text-ink-muted border-b text-[11px] font-semibold tracking-wider uppercase">
                    <th className="px-4 py-3 text-start">{dict.equipment.tableHeaders.code}</th>
                    <th className="px-4 py-3 text-start">{dict.equipment.tableHeaders.asset}</th>
                    <th className="px-4 py-3 text-start">{dict.equipment.tableHeaders.spec}</th>
                    <th className="px-4 py-3 text-start">{dict.equipment.tableHeaders.capacity}</th>
                    <th className="px-4 py-3 text-start">
                      {dict.equipment.tableHeaders.availability}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-border divide-y">
                  {dict.equipment.items.map((item) => (
                    <tr key={item.code} className="hover:bg-ground/60 transition-colors">
                      <td className="font-mono-tech text-accent px-4 py-3.5 text-xs font-medium">
                        {item.code}
                      </td>
                      <td className="text-ink px-4 py-3.5 text-xs font-semibold">{item.asset}</td>
                      <td className="text-ink-muted px-4 py-3.5 text-xs">{item.spec}</td>
                      <td className="font-mono-tech text-ink px-4 py-3.5 text-xs font-medium whitespace-nowrap">
                        {item.capacity}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${
                            item.status === "available"
                              ? "border-accent/40 bg-accent-soft text-accent"
                              : "border-border-strong bg-surface-muted text-ink-muted"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 ${
                              item.status === "available" ? "bg-accent" : "bg-ink-muted"
                            }`}
                            aria-hidden="true"
                          />
                          {item.status === "available"
                            ? dict.equipment.availableTag
                            : dict.equipment.mobilizingTag}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Piling QA note */}
            <div className="border-border bg-surface mt-6 flex items-start gap-4 border p-5">
              <div className="border-accent/40 bg-accent-soft text-accent flex h-9 w-9 shrink-0 items-center justify-center border">
                <ShieldCheck className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-ink text-sm font-semibold">{dict.equipment.pilingNoteTitle}</h3>
                <p className="text-ink-muted mt-1 text-xs leading-relaxed">
                  {dict.equipment.pilingNoteBody}
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Architectural SVG schematic + personnel roster */}
          <ScrollReveal delayMs={80} className="flex flex-col gap-6 lg:col-span-5">
            <div className="border-border bg-surface border">
              <div className="text-ink p-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 800 360"
                  fill="none"
                  role="img"
                  aria-label={dict.equipment.schematicCaption}
                  className="h-auto w-full"
                >
                  <rect
                    x="1"
                    y="1"
                    width="798"
                    height="358"
                    stroke="currentColor"
                    strokeOpacity="0.16"
                  />
                  <g stroke="currentColor" strokeOpacity="0.07" strokeWidth="1">
                    <line x1="100" y1="0" x2="100" y2="360" />
                    <line x1="200" y1="0" x2="200" y2="360" />
                    <line x1="300" y1="0" x2="300" y2="360" />
                    <line x1="400" y1="0" x2="400" y2="360" />
                    <line x1="500" y1="0" x2="500" y2="360" />
                    <line x1="600" y1="0" x2="600" y2="360" />
                    <line x1="700" y1="0" x2="700" y2="360" />
                    <line x1="0" y1="90" x2="800" y2="90" />
                    <line x1="0" y1="180" x2="800" y2="180" />
                    <line x1="0" y1="270" x2="800" y2="270" />
                  </g>
                  <line
                    x1="36"
                    y1="262"
                    x2="764"
                    y2="262"
                    stroke="currentColor"
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                  />
                  <g
                    stroke="currentColor"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  >
                    <line x1="160" y1="262" x2="160" y2="322" />
                    <line x1="400" y1="262" x2="400" y2="322" />
                    <line x1="640" y1="262" x2="640" y2="322" />
                  </g>
                  <g stroke="currentColor" strokeOpacity="0.85" strokeWidth="2">
                    <rect x="154" y="182" width="12" height="80" />
                    <rect x="394" y="182" width="12" height="80" />
                    <rect x="634" y="182" width="12" height="80" />
                  </g>
                  <g stroke="var(--color-accent)" strokeWidth="2.5">
                    <line x1="88" y1="214" x2="232" y2="142" />
                    <line x1="328" y1="214" x2="472" y2="142" />
                    <line x1="568" y1="214" x2="712" y2="142" />
                  </g>
                  <g fill="var(--color-accent)">
                    <circle cx="160" cy="178" r="4" />
                    <circle cx="400" cy="178" r="4" />
                    <circle cx="640" cy="178" r="4" />
                  </g>
                  <g
                    stroke="var(--color-accent)"
                    strokeOpacity="0.38"
                    strokeWidth="1"
                    strokeDasharray="5 5"
                  >
                    <line x1="115" y1="36" x2="170" y2="164" />
                    <line x1="355" y1="36" x2="410" y2="164" />
                    <line x1="595" y1="36" x2="650" y2="164" />
                  </g>
                  <g stroke="currentColor" strokeOpacity="0.4" strokeWidth="1">
                    <line x1="160" y1="108" x2="400" y2="108" />
                    <line x1="160" y1="100" x2="160" y2="116" />
                    <line x1="400" y1="100" x2="400" y2="116" />
                  </g>
                  <text
                    x="280"
                    y="100"
                    textAnchor="middle"
                    fill="currentColor"
                    fillOpacity="0.7"
                    fontFamily="var(--font-mono)"
                    fontSize="12"
                  >
                    PITCH 5.60 M
                  </text>
                  <text
                    x="160"
                    y="344"
                    textAnchor="middle"
                    fill="currentColor"
                    fillOpacity="0.6"
                    fontFamily="var(--font-mono)"
                    fontSize="11"
                  >
                    PILE -1.80 M
                  </text>
                  <text
                    x="400"
                    y="344"
                    textAnchor="middle"
                    fill="currentColor"
                    fillOpacity="0.6"
                    fontFamily="var(--font-mono)"
                    fontSize="11"
                  >
                    AXIS +1.65 M
                  </text>
                  <text
                    x="640"
                    y="344"
                    textAnchor="middle"
                    fill="currentColor"
                    fillOpacity="0.6"
                    fontFamily="var(--font-mono)"
                    fontSize="11"
                  >
                    SAT ±55°
                  </text>
                </svg>
              </div>
              <div className="border-border bg-surface-muted text-ink-muted border-t px-4 py-2.5 text-[11px]">
                {dict.equipment.schematicCaption}
              </div>
            </div>

            <div className="border-border bg-surface border">
              <div className="border-border bg-surface-muted text-ink flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <Wrench className="text-accent h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>{dict.equipment.personnelTitle}</span>
              </div>
              <ul className="divide-border divide-y">
                {dict.equipment.personnelItems.map((person) => (
                  <li
                    key={person.role}
                    className="flex items-center justify-between gap-3 px-4 py-3 text-xs"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="text-accent mt-0.5 h-3.5 w-3.5 shrink-0"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <div>
                        <div className="text-ink font-medium">{person.role}</div>
                        <div className="text-ink-muted mt-0.5 text-[11px]">{person.cert}</div>
                      </div>
                    </div>
                    <span className="font-mono-tech border-border bg-ground text-ink shrink-0 border px-2 py-0.5 font-medium">
                      {person.count}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
