"use client";

import * as React from "react";
import { Globe } from "lucide-react";
import { useRouter } from "next/navigation";
import { LOCALE_COOKIE_NAME } from "@/i18n";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/utils";

interface LocaleToggleProps {
  locale: Locale;
  switchLabel: string;
  className?: string;
}

export function LocaleToggle({ locale, switchLabel, className }: LocaleToggleProps) {
  const router = useRouter();
  const nextLocale: Locale = locale === "fa" ? "en" : "fa";

  const handleToggle = () => {
    try {
      localStorage.setItem(LOCALE_COOKIE_NAME, nextLocale);
      document.cookie = `${LOCALE_COOKIE_NAME}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
      document.documentElement.setAttribute("lang", nextLocale);
      document.documentElement.setAttribute("dir", nextLocale === "fa" ? "rtl" : "ltr");
    } catch {
      // ignore storage errors in restricted contexts
    }

    const hash = typeof window !== "undefined" ? window.location.hash : "";
    router.push(`/${nextLocale}${hash}`);
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={switchLabel}
      className={cn(
        "border-border bg-surface text-ink hover:border-border-strong hover:text-accent inline-flex h-9 shrink-0 items-center gap-1.5 border px-2.5 text-xs font-medium transition-colors",
        className
      )}
    >
      <Globe className="text-ink-muted h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
      <span className={nextLocale === "en" ? "font-mono-tech tracking-wider" : ""}>
        {switchLabel}
      </span>
    </button>
  );
}
