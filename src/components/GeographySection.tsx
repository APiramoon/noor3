"use client";

import * as React from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { REGION_STATS, TOTAL_MWP, TOTAL_PROJECTS } from "@/data/placeholders";
import { formatMetric } from "@/i18n";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";

interface GeographySectionProps {
  dict: Dictionary;
}

type MetricMode = "projects" | "mwp";

export function GeographySection({ dict }: GeographySectionProps) {
  const [mode, setMode] = React.useState<MetricMode>("mwp");
  const [activeRegionId, setActiveRegionId] = React.useState<string>("central-plateau");

  const maxVal = React.useMemo(
    () =>
      Math.max(...REGION_STATS.map((region) => (mode === "mwp" ? region.mwp : region.projects))),
    [mode]
  );

  const hubLinks: Array<[string, string]> = [
    ["central-plateau", "khorasan"],
    ["central-plateau", "kerman-yazd"],
    ["central-plateau", "fars-south"],
    ["central-plateau", "northwest"],
    ["northwest", "caucasus-corridor"],
    ["kerman-yazd", "khorasan"],
    ["kerman-yazd", "fars-south"],
  ];

  const regionById = React.useMemo(() => {
    const map = new Map(REGION_STATS.map((r) => [r.id, r]));
    return map;
  }, []);

  return (
    <section id="geography" className="border-border bg-surface border-b py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <ScrollReveal className="border-border mb-12 flex flex-col justify-between gap-6 border-b pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="text-ink-muted mb-3 flex items-center gap-3 text-xs font-medium">
              <span className="font-mono-tech text-accent">{dict.geography.sectionIndex}</span>
              <span className="bg-border-strong h-px w-8" aria-hidden="true" />
              <span className="tracking-[0.06em] uppercase">{dict.geography.eyebrow}</span>
            </div>
            <h2 className="text-ink text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
              {dict.geography.title}
            </h2>
            <p className="text-ink-muted mt-3 text-sm leading-relaxed">{dict.geography.subtitle}</p>
          </div>

          {/* Toggle Projects / MWp */}
          <div
            role="tablist"
            aria-label={dict.geography.eyebrow}
            className="border-border bg-ground inline-flex shrink-0 border p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "projects"}
              onClick={() => setMode("projects")}
              className={cn(
                "px-4 py-2 text-xs font-semibold transition-colors",
                mode === "projects" ? "bg-accent text-accent-ink" : "text-ink-muted hover:text-ink"
              )}
            >
              {dict.geography.toggleProjects}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "mwp"}
              onClick={() => setMode("mwp")}
              className={cn(
                "font-mono-tech px-4 py-2 text-xs font-semibold transition-colors",
                mode === "mwp" ? "bg-accent text-accent-ink" : "text-ink-muted hover:text-ink"
              )}
            >
              {dict.geography.toggleMwp}
            </button>
          </div>
        </ScrollReveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Interactive schematic corridor map */}
          <ScrollReveal className="border-border bg-ground border lg:col-span-6">
            <div className="border-border bg-surface-muted flex items-center justify-between border-b px-4 py-3">
              <span className="text-ink text-xs font-semibold">{dict.geography.mapTitle}</span>
              <span className="font-mono-tech text-accent text-[11px]">
                {mode === "mwp"
                  ? `${formatMetric(TOTAL_MWP, 1)} MWp`
                  : `${TOTAL_PROJECTS} ${dict.geography.toggleProjects}`}
              </span>
            </div>

            <div className="text-ink p-4 sm:p-6">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 340"
                className="h-auto w-full"
                role="img"
                aria-label={dict.geography.mapTitle}
              >
                {/* Drafting grid */}
                <g stroke="currentColor" strokeOpacity="0.06" strokeWidth="1">
                  {[80, 160, 240, 320, 400, 480, 560].map((x) => (
                    <line key={`vx-${x}`} x1={x} y1={0} x2={x} y2={340} />
                  ))}
                  {[68, 136, 204, 272].map((y) => (
                    <line key={`hy-${y}`} x1={0} y1={y} x2={640} y2={y} />
                  ))}
                </g>

                {/* Abstract regional polygon silhouette */}
                <path
                  d="M118,86 L186,44 L268,62 L352,82 L496,74 L554,132 L542,226 L468,286 L348,298 L254,252 L172,188 L112,134 Z"
                  fill="var(--color-surface)"
                  stroke="var(--color-border-strong)"
                  strokeWidth="1.25"
                />

                {/* Transmission corridor links */}
                <g stroke="var(--color-border-strong)" strokeWidth="1.2" strokeDasharray="4 4">
                  {hubLinks.map(([fromId, toId]) => {
                    const a = regionById.get(fromId);
                    const b = regionById.get(toId);
                    if (!a || !b) return null;
                    return <line key={`${fromId}-${toId}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
                  })}
                </g>

                {/* Region nodes */}
                {REGION_STATS.map((region) => {
                  const val = mode === "mwp" ? region.mwp : region.projects;
                  const radius = 14 + (val / maxVal) * 18;
                  const isActive = activeRegionId === region.id;
                  return (
                    <g
                      key={region.id}
                      onClick={() => setActiveRegionId(region.id)}
                      onMouseEnter={() => setActiveRegionId(region.id)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={region.x}
                        cy={region.y}
                        r={radius}
                        fill="var(--color-accent)"
                        fillOpacity={isActive ? 0.24 : 0.11}
                        stroke="var(--color-accent)"
                        strokeWidth={isActive ? 2 : 1}
                      />
                      <circle
                        cx={region.x}
                        cy={region.y}
                        r={4}
                        fill={isActive ? "var(--color-accent)" : "var(--color-ink)"}
                      />
                      <text
                        x={region.x}
                        y={region.y - radius - 6}
                        textAnchor="middle"
                        fill="currentColor"
                        fontFamily="var(--font-mono)"
                        fontSize="11"
                        fontWeight={isActive ? "700" : "500"}
                      >
                        {mode === "mwp" ? `${formatMetric(region.mwp, 1)}` : `${region.projects}`}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="border-border bg-surface-muted text-ink-muted flex items-center justify-between border-t px-4 py-2.5 text-[11px]">
              <span>{dict.geography.mapNote}</span>
              <span className="font-mono-tech">WGS-84 REF</span>
            </div>
          </ScrollReveal>

          {/* Tabular corridor breakdown */}
          <ScrollReveal delayMs={80} className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="border-border bg-surface overflow-x-auto border">
              <table className="w-full min-w-[460px] border-collapse text-sm">
                <thead>
                  <tr className="border-border bg-surface-muted text-ink-muted border-b text-[11px] font-semibold tracking-wider uppercase">
                    <th className="px-4 py-3 text-start">{dict.geography.tableHeaders.region}</th>
                    <th className="px-4 py-3 text-start">{dict.geography.tableHeaders.corridor}</th>
                    <th className="px-4 py-3 text-end">{dict.geography.tableHeaders.projects}</th>
                    <th className="px-4 py-3 text-end">{dict.geography.tableHeaders.capacity}</th>
                  </tr>
                </thead>
                <tbody className="divide-border divide-y">
                  {dict.geography.regions.map((regionMeta) => {
                    const stats = regionById.get(regionMeta.id);
                    if (!stats) return null;
                    const isActive = activeRegionId === regionMeta.id;
                    const barPct = Math.round(
                      ((mode === "mwp" ? stats.mwp : stats.projects) / maxVal) * 100
                    );

                    return (
                      <tr
                        key={regionMeta.id}
                        onMouseEnter={() => setActiveRegionId(regionMeta.id)}
                        onClick={() => setActiveRegionId(regionMeta.id)}
                        className={cn(
                          "cursor-pointer transition-colors",
                          isActive ? "bg-accent-soft" : "hover:bg-ground/60"
                        )}
                      >
                        <td className="px-4 py-3.5">
                          <div className="text-ink text-xs font-semibold">{regionMeta.name}</div>
                          <div className="bg-border mt-1.5 h-1 w-full max-w-[160px]">
                            <div
                              className="bg-accent h-full transition-all duration-300"
                              style={{ width: `${barPct}%` }}
                            />
                          </div>
                        </td>
                        <td className="text-ink-muted px-4 py-3.5 text-xs">
                          <div>{regionMeta.corridor}</div>
                          <div className="text-accent mt-0.5 text-[10px] font-medium">
                            {regionMeta.status}
                          </div>
                        </td>
                        <td
                          className={cn(
                            "font-mono-tech px-4 py-3.5 text-end text-xs",
                            mode === "projects" ? "text-ink font-semibold" : "text-ink-muted"
                          )}
                        >
                          {stats.projects}
                        </td>
                        <td
                          className={cn(
                            "font-mono-tech px-4 py-3.5 text-end text-xs",
                            mode === "mwp" ? "text-ink font-semibold" : "text-ink-muted"
                          )}
                        >
                          {formatMetric(stats.mwp, 1)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr className="border-border-strong bg-surface-muted border-t-2 font-semibold">
                    <td colSpan={2} className="text-ink px-4 py-3 text-xs">
                      {dict.geography.totalLabel}
                    </td>
                    <td className="font-mono-tech text-ink px-4 py-3 text-end text-xs">
                      {TOTAL_PROJECTS}
                    </td>
                    <td className="font-mono-tech text-accent px-4 py-3 text-end text-xs">
                      {formatMetric(TOTAL_MWP, 1)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
