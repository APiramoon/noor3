"use client";

import * as React from "react";
import { ArrowUpRight, MapPin, X } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { PROJECTS_DATA, type ProjectEntry } from "@/data/placeholders";
import { formatMetric } from "@/i18n";
import type { Dictionary, ProjectCategory } from "@/i18n/types";
import { cn } from "@/lib/utils";

interface ProjectsShowcaseProps {
  dict: Dictionary;
}

const CATEGORIES: ProjectCategory[] = ["utility", "tracker", "commercial", "rooftop"];

export function ProjectsShowcase({ dict }: ProjectsShowcaseProps) {
  const [selectedRegion, setSelectedRegion] = React.useState<string>("all");
  const [selectedCategory, setSelectedCategory] = React.useState<string>("all");
  const [activeProject, setActiveProject] = React.useState<ProjectEntry | null>(null);

  const regionOptions = React.useMemo(() => {
    const uniqueIds = Array.from(new Set(PROJECTS_DATA.map((p) => p.regionId)));
    return uniqueIds.map((id) => {
      const meta = dict.geography.regions.find((r) => r.id === id);
      return { id, label: meta?.corridor ?? id };
    });
  }, [dict.geography.regions]);

  const filteredProjects = React.useMemo(() => {
    return PROJECTS_DATA.filter((project) => {
      const matchRegion = selectedRegion === "all" || project.regionId === selectedRegion;
      const matchCategory = selectedCategory === "all" || project.category === selectedCategory;
      return matchRegion && matchCategory;
    });
  }, [selectedRegion, selectedCategory]);

  React.useEffect(() => {
    if (!activeProject) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeProject]);

  const activeDetails = activeProject ? dict.projects.items[activeProject.id] : undefined;

  return (
    <section id="projects" className="border-border bg-surface border-b py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <ScrollReveal className="border-border mb-10 grid gap-6 border-b pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="text-ink-muted mb-3 flex items-center gap-3 text-xs font-medium">
              <span className="font-mono-tech text-accent">{dict.projects.sectionIndex}</span>
              <span className="bg-border-strong h-px w-8" aria-hidden="true" />
              <span className="tracking-[0.06em] uppercase">{dict.projects.eyebrow}</span>
            </div>
            <h2 className="text-ink text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
              {dict.projects.title}
            </h2>
          </div>
          <p className="text-ink-muted text-sm leading-relaxed lg:col-span-5">
            {dict.projects.subtitle}
          </p>
        </ScrollReveal>

        {/* Filter bar */}
        <div className="border-border bg-ground mb-8 flex flex-col gap-4 border p-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Type filter pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-ink-muted me-1 text-[11px] font-semibold tracking-wider uppercase">
              {dict.projects.filterTypeLabel}:
            </span>
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "border px-3 py-1.5 text-xs font-medium transition-colors",
                selectedCategory === "all"
                  ? "border-accent bg-accent text-accent-ink"
                  : "border-border bg-surface text-ink-muted hover:border-border-strong hover:text-ink"
              )}
            >
              {dict.projects.filterAll}
            </button>
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "border px-3 py-1.5 text-xs font-medium transition-colors",
                  selectedCategory === category
                    ? "border-accent bg-accent text-accent-ink"
                    : "border-border bg-surface text-ink-muted hover:border-border-strong hover:text-ink"
                )}
              >
                {dict.projects.categories[category]}
              </button>
            ))}
          </div>

          {/* Region filter select */}
          <div className="flex items-center gap-2">
            <label
              htmlFor="region-filter"
              className="text-ink-muted text-[11px] font-semibold tracking-wider uppercase"
            >
              {dict.projects.filterRegionLabel}:
            </label>
            <select
              id="region-filter"
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="border-border bg-surface text-ink focus:border-accent h-9 border px-3 text-xs font-medium"
            >
              <option value="all">{dict.projects.filterAll}</option>
              {regionOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Portfolio grid */}
        {filteredProjects.length === 0 ? (
          <div className="border-border bg-ground text-ink-muted border p-12 text-center text-sm">
            <p>{dict.projects.emptyState}</p>
            <button
              type="button"
              onClick={() => {
                setSelectedRegion("all");
                setSelectedCategory("all");
              }}
              className="border-border-strong bg-surface text-ink hover:border-accent hover:text-accent mt-4 border px-4 py-2 text-xs font-semibold"
            >
              {dict.projects.filterAll}
            </button>
          </div>
        ) : (
          <div className="border-border bg-border grid grid-cols-1 gap-px border md:grid-cols-2 lg:grid-cols-4">
            {filteredProjects.map((project) => {
              const info = dict.projects.items[project.id];
              if (!info) return null;

              return (
                <article
                  key={project.id}
                  className="group bg-surface hover:bg-ground/50 flex flex-col transition-colors"
                >
                  <div className="border-border bg-surface-muted relative aspect-[4/3] w-full overflow-hidden border-b">
                    <img
                      src={project.image}
                      alt={info.title}
                      width={640}
                      height={480}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="font-mono-tech border-border bg-surface/95 text-ink absolute start-3 top-3 border px-2 py-0.5 text-[10px] font-semibold">
                      {project.code}
                    </span>
                    <span className="font-mono-tech bg-accent text-accent-ink absolute end-3 bottom-3 px-2 py-0.5 text-[11px] font-semibold">
                      {formatMetric(project.capacityMwp, 1)} MWp
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="text-ink-muted flex items-center justify-between gap-2 text-[11px]">
                      <span className="inline-flex items-center gap-1 truncate">
                        <MapPin
                          className="text-accent h-3 w-3 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span className="truncate">{info.regionName}</span>
                      </span>
                      <span className="font-mono-tech shrink-0">{project.year}</span>
                    </div>

                    <h3 className="text-ink mt-2.5 text-sm leading-snug font-semibold">
                      {info.title}
                    </h3>

                    <p className="text-ink-muted mt-2 line-clamp-2 flex-1 text-xs leading-relaxed">
                      {info.summary}
                    </p>

                    <div className="border-border mt-4 flex items-center justify-between border-t pt-3">
                      <span className="text-ink-muted text-[11px] font-medium">
                        {dict.projects.categories[project.category]}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="text-accent hover:text-accent-hover inline-flex items-center gap-1 text-xs font-semibold transition-colors"
                      >
                        <span>{dict.projects.viewDetails}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 rtl:-scale-x-100"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Accessible Project Detail Modal / Drawer */}
      {activeProject && activeDetails && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="border-border bg-surface relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="border-border bg-surface sticky top-0 z-10 flex items-center justify-between border-b px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="font-mono-tech border-accent/40 bg-accent-soft text-accent border px-2 py-0.5 text-xs font-semibold">
                  {activeProject.code}
                </span>
                <span className="font-mono-tech text-ink-muted text-xs">
                  {formatMetric(activeProject.capacityMwp, 1)} MWp
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label={dict.common.close}
                className="border-border bg-ground text-ink hover:border-accent hover:text-accent inline-flex h-8 w-8 items-center justify-center border"
              >
                <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="border-border bg-surface-muted aspect-[16/9] w-full border-b">
              <img
                src={activeProject.image}
                alt={activeDetails.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6">
              <h3 id="project-modal-title" className="text-ink text-xl font-semibold">
                {activeDetails.title}
              </h3>
              <p className="text-ink-muted mt-2 text-sm leading-relaxed">{activeDetails.summary}</p>

              {/* Spec ledger */}
              <div className="mt-6">
                <h4 className="text-ink-muted mb-3 text-xs font-semibold tracking-wider uppercase">
                  {dict.projects.drawer.specsTitle}
                </h4>
                <dl className="border-border bg-border grid grid-cols-1 gap-px border sm:grid-cols-2">
                  {[
                    [dict.projects.drawer.location, activeDetails.regionName],
                    [
                      dict.projects.drawer.capacity,
                      `${formatMetric(activeProject.capacityMwp, 1)} MWp`,
                    ],
                    [dict.projects.drawer.year, String(activeProject.year)],
                    [dict.projects.drawer.mounting, activeDetails.mounting],
                    [dict.projects.drawer.modules, activeProject.modulesCount],
                    [dict.projects.drawer.gridConnection, activeDetails.gridConnection],
                    [dict.projects.drawer.duration, `${activeProject.durationMonths} mo`],
                    [dict.projects.drawer.status, activeDetails.statusLabel],
                    [dict.projects.drawer.coordinates, activeProject.coordinates],
                  ].map(([label, value]) => (
                    <div key={label} className="bg-ground px-4 py-3">
                      <dt className="text-ink-muted text-[11px]">{label}</dt>
                      <dd className="font-mono-tech text-ink mt-0.5 text-xs font-semibold">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Scope checklist */}
              <div className="mt-6">
                <h4 className="text-ink-muted mb-3 text-xs font-semibold tracking-wider uppercase">
                  {dict.projects.drawer.scopeTitle}
                </h4>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {activeDetails.scope.map((item) => (
                    <li
                      key={item}
                      className="border-border bg-ground text-ink flex items-center gap-2 border px-3 py-2 text-xs"
                    >
                      <span className="bg-accent h-1.5 w-1.5 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-border mt-8 flex flex-wrap items-center justify-end gap-3 border-t pt-5">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="border-border text-ink-muted hover:border-ink hover:text-ink h-10 border px-4 text-xs font-medium"
                >
                  {dict.common.close}
                </button>
                <a
                  href="#contact"
                  onClick={() => setActiveProject(null)}
                  className="bg-accent text-accent-ink hover:bg-accent-hover inline-flex h-10 items-center gap-1.5 px-5 text-xs font-semibold"
                >
                  <span>{dict.projects.drawer.inquireSimilar}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 rtl:-scale-x-100"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
