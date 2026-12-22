import type { ProjectCategory } from "@/i18n/types";

export interface ServiceAsset {
  id: string;
  image: string;
  iconKey: "layers" | "grid" | "mountain" | "truck" | "compass" | "hammer";
}

export const SERVICE_ASSETS: ServiceAsset[] = [
  {
    id: "module-installation",
    image: "/images/service-modules.jpg",
    iconKey: "grid",
  },
  {
    id: "upper-structure",
    image: "/images/service-substructure.jpg",
    iconKey: "layers",
  },
  {
    id: "civil-works",
    image: "/images/service-civil.jpg",
    iconKey: "mountain",
  },
  {
    id: "equipment-rental",
    image: "/images/service-equipment.jpg",
    iconKey: "truck",
  },
  {
    id: "site-organization",
    image: "/images/service-organization.jpg",
    iconKey: "compass",
  },
  {
    id: "pile-works",
    image: "/images/service-piling.jpg",
    iconKey: "hammer",
  },
];

export interface RegionStat {
  id: string;
  projects: number;
  mwp: number;
  /** Schematic SVG coordinates (viewBox 0 0 640 360) */
  x: number;
  y: number;
  hub: boolean;
}

export const REGION_STATS: RegionStat[] = [
  { id: "central-plateau", projects: 24, mwp: 218.5, x: 318, y: 178, hub: true },
  { id: "khorasan", projects: 14, mwp: 132.0, x: 472, y: 118, hub: true },
  { id: "fars-south", projects: 11, mwp: 96.4, x: 342, y: 268, hub: false },
  { id: "kerman-yazd", projects: 12, mwp: 114.2, x: 422, y: 222, hub: true },
  { id: "northwest", projects: 6, mwp: 42.8, x: 162, y: 96, hub: false },
  { id: "caucasus-corridor", projects: 4, mwp: 28.6, x: 204, y: 58, hub: false },
];

export const TOTAL_PROJECTS = REGION_STATS.reduce((sum, r) => sum + r.projects, 0);
export const TOTAL_MWP = Number(REGION_STATS.reduce((sum, r) => sum + r.mwp, 0).toFixed(1));

export interface ProjectEntry {
  id: string;
  code: string;
  regionId: string;
  category: ProjectCategory;
  capacityMwp: number;
  year: number;
  modulesCount: string;
  durationMonths: number;
  coordinates: string;
  image: string;
  featured: boolean;
}

export const PROJECTS_DATA: ProjectEntry[] = [
  {
    id: "yazd-ardakan",
    code: "NR-2025-YZD01",
    regionId: "kerman-yazd",
    category: "utility",
    capacityMwp: 42.0,
    year: 2025,
    modulesCount: "64,615 × 650 Wp",
    durationMonths: 9,
    coordinates: "32.3100° N, 54.0175° E",
    image: "/images/project-overview.jpg",
    featured: true,
  },
  {
    id: "isfahan-kuhpayeh",
    code: "NR-2025-ISF04",
    regionId: "central-plateau",
    category: "tracker",
    capacityMwp: 36.5,
    year: 2025,
    modulesCount: "56,154 × 650 Wp",
    durationMonths: 8,
    coordinates: "32.7169° N, 52.4331° E",
    image: "/images/hero-solar-array.jpg",
    featured: true,
  },
  {
    id: "khorasan-sabzevar",
    code: "NR-2024-KHR02",
    regionId: "khorasan",
    category: "utility",
    capacityMwp: 28.4,
    year: 2024,
    modulesCount: "48,965 × 580 Wp",
    durationMonths: 7,
    coordinates: "36.2126° N, 57.6819° E",
    image: "/images/service-piling.jpg",
    featured: true,
  },
  {
    id: "fars-abadeh",
    code: "NR-2024-FRS07",
    regionId: "fars-south",
    category: "tracker",
    capacityMwp: 22.8,
    year: 2024,
    modulesCount: "39,310 × 580 Wp",
    durationMonths: 6,
    coordinates: "31.1608° N, 52.6506° E",
    image: "/images/service-substructure.jpg",
    featured: true,
  },
  {
    id: "qazvin-industrial",
    code: "NR-2024-QZN03",
    regionId: "central-plateau",
    category: "commercial",
    capacityMwp: 12.6,
    year: 2024,
    modulesCount: "21,724 × 580 Wp",
    durationMonths: 4,
    coordinates: "36.2688° N, 50.0041° E",
    image: "/images/service-organization.jpg",
    featured: false,
  },
  {
    id: "tabriz-logistics",
    code: "NR-2023-TBZ02",
    regionId: "northwest",
    category: "rooftop",
    capacityMwp: 6.4,
    year: 2023,
    modulesCount: "11,636 × 550 Wp",
    durationMonths: 3,
    coordinates: "38.0962° N, 46.2738° E",
    image: "/images/service-modules.jpg",
    featured: false,
  },
  {
    id: "kerman-sirjan",
    code: "NR-2025-KRM09",
    regionId: "kerman-yazd",
    category: "commercial",
    capacityMwp: 18.2,
    year: 2025,
    modulesCount: "28,889 × 630 Wp",
    durationMonths: 5,
    coordinates: "29.4519° N, 55.6809° E",
    image: "/images/about-engineering.jpg",
    featured: false,
  },
  {
    id: "arak-corridor",
    code: "NR-2023-ARK05",
    regionId: "central-plateau",
    category: "utility",
    capacityMwp: 16.0,
    year: 2023,
    modulesCount: "29,090 × 550 Wp",
    durationMonths: 6,
    coordinates: "34.0954° N, 49.7013° E",
    image: "/images/service-civil.jpg",
    featured: false,
  },
];
