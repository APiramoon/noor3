"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { brandConfig } from "@/config/brand";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  locale: Locale;
  divisionLabel: string;
  compact?: boolean;
  className?: string;
}

/**
 * Deferred logo slot with locked geometry (zero CLS).
 * To swap in final brand artwork, drop:
 *   /public/images/noor-logo-light.svg
 *   /public/images/noor-logo-dark.svg
 * and set NEXT_PUBLIC_BRAND_LOGO_LIGHT / NEXT_PUBLIC_BRAND_LOGO_DARK (or edit src/config/brand.ts).
 */
export function BrandLogo({ locale, divisionLabel, compact = false, className }: BrandLogoProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";
  const customLogoSrc = isDark
    ? (brandConfig.logoUrlDark ?? brandConfig.logoUrl)
    : (brandConfig.logoUrlLight ?? brandConfig.logoUrl);

  const { markSize, wordmarkWidth, height } = brandConfig.logoSlot;
  const totalWidth = compact ? markSize : markSize + 10 + wordmarkWidth;

  if (customLogoSrc) {
    return (
      <span
        className={cn("inline-flex shrink-0 items-center", className)}
        style={{ width: totalWidth, height }}
      >
        <img
          src={customLogoSrc}
          alt={locale === "fa" ? brandConfig.nameFa : brandConfig.nameEn}
          width={totalWidth}
          height={height}
          className="h-full w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <span
      className={cn("inline-flex shrink-0 items-center gap-2.5 select-none", className)}
      style={{ height }}
    >
      {/* Minimal geometric sun-aperture engineering mark */}
      <svg
        width={markSize}
        height={markSize}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="1" y="1" width="30" height="30" stroke="currentColor" strokeWidth="1.5" />
        <line x1="16" y1="5" x2="16" y2="9" stroke="var(--color-accent)" strokeWidth="1.75" />
        <line x1="16" y1="23" x2="16" y2="27" stroke="var(--color-accent)" strokeWidth="1.75" />
        <line x1="5" y1="16" x2="9" y2="16" stroke="var(--color-accent)" strokeWidth="1.75" />
        <line x1="23" y1="16" x2="27" y2="16" stroke="var(--color-accent)" strokeWidth="1.75" />
        <polygon points="16,9.5 22.5,16 16,22.5 9.5,16" fill="var(--color-accent)" />
        <circle cx="16" cy="16" r="2.2" fill="var(--color-ground)" />
      </svg>

      {!compact && (
        <span
          className="flex shrink-0 flex-col justify-center leading-none"
          style={{ width: wordmarkWidth }}
        >
          <span
            className={cn(
              "text-ink font-semibold tracking-tight",
              locale === "fa" ? "text-[15px]" : "font-mono-tech text-[13px] tracking-[0.12em]"
            )}
          >
            {locale === "fa" ? brandConfig.nameFa : brandConfig.nameEn}
          </span>
          <span className="text-ink-muted mt-1 truncate text-[10px] font-medium tracking-[0.06em] uppercase">
            {divisionLabel}
          </span>
        </span>
      )}
    </span>
  );
}
