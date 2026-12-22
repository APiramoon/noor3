export interface BrandConfig {
  /** Primary English corporate name */
  nameEn: string;
  /** Primary Persian corporate name */
  nameFa: string;
  /** Optional single logo URL override for both themes (env-configurable) */
  logoUrl?: string;
  /** Optional light-theme logo path (e.g. /images/noor-logo-light.svg) */
  logoUrlLight?: string;
  /** Optional dark-theme logo path (e.g. /images/noor-logo-dark.svg) */
  logoUrlDark?: string;
  /** Fixed geometric lockup slot dimensions (prevents CLS when swapping logo assets) */
  logoSlot: {
    markSize: number;
    wordmarkWidth: number;
    height: number;
  };
  /** Toggle subtle placeholder indicator badges in UI */
  showPlaceholderBadge: boolean;
  /** Default locale when no cookie or path prefix is present */
  defaultLocale: "fa" | "en";
  /** Contact placeholder endpoints */
  contact: {
    email: string;
    emergencyPhone: string;
    corporatePhone: string;
    siteUrl: string;
  };
}

function normalizeOptionalUrl(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : undefined;
}

export const brandConfig: BrandConfig = {
  nameEn: "NOOR ENERGY",
  nameFa: "نور انرژی",
  logoUrl: normalizeOptionalUrl(process.env.NEXT_PUBLIC_BRAND_LOGO_URL),
  logoUrlLight: normalizeOptionalUrl(process.env.NEXT_PUBLIC_BRAND_LOGO_LIGHT),
  logoUrlDark: normalizeOptionalUrl(process.env.NEXT_PUBLIC_BRAND_LOGO_DARK),
  logoSlot: {
    markSize: 32,
    wordmarkWidth: 144,
    height: 36,
  },
  showPlaceholderBadge: process.env.NEXT_PUBLIC_SHOW_PLACEHOLDER_BADGE === "true",
  defaultLocale: process.env.NEXT_PUBLIC_DEFAULT_LOCALE === "en" ? "en" : "fa",
  contact: {
    email: "rfq@noor-energy.example",
    emergencyPhone: "+98 21 0000 0911",
    corporatePhone: "+98 21 0000 4200",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  },
};
