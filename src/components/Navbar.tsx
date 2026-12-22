"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LocaleToggle } from "@/components/LocaleToggle";
import type { Dictionary, Locale } from "@/i18n/types";
import { cn } from "@/lib/utils";

interface NavbarProps {
  locale: Locale;
  dict: Dictionary;
}

export function Navbar({ locale, dict }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const navItems = [
    { href: "#services", label: dict.nav.services },
    { href: "#about", label: dict.nav.about },
    { href: "#equipment", label: dict.nav.equipment },
    { href: "#geography", label: dict.nav.geography },
    { href: "#projects", label: dict.nav.projects },
    { href: "#standards", label: dict.nav.standards },
  ];

  React.useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <header className="border-border bg-ground/95 sticky top-0 z-40 border-b backdrop-blur-sm">
      <a
        href="#main-content"
        className="focus:bg-accent focus:text-accent-ink sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        {dict.common.skipToContent}
      </a>

      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link
          href={`/${locale}`}
          aria-label={dict.brand.logoAriaLabel}
          className="text-ink inline-flex shrink-0 items-center transition-opacity hover:opacity-85"
        >
          <BrandLogo locale={locale} divisionLabel={dict.brand.division} />
        </Link>

        <nav aria-label={dict.nav.services} className="hidden items-center gap-6 xl:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-ink-muted hover:text-ink text-[13px] font-medium whitespace-nowrap transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LocaleToggle locale={locale} switchLabel={dict.common.switchLocaleLabel} />
          <ThemeToggle
            lightLabel={dict.common.toggleThemeLight}
            darkLabel={dict.common.toggleThemeDark}
          />
          <a
            href="#contact"
            className={cn(
              "bg-accent text-accent-ink hover:bg-accent-hover hidden h-9 items-center gap-1.5 px-4 text-xs font-semibold transition-colors sm:inline-flex"
            )}
          >
            <span>{dict.nav.cta}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 rtl:-scale-x-100"
              strokeWidth={2}
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? dict.common.closeMenu : dict.common.openMenu}
            className="border-border bg-surface text-ink hover:border-border-strong inline-flex h-9 w-9 shrink-0 items-center justify-center border transition-colors xl:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-border bg-surface border-t xl:hidden">
          <nav className="divide-border mx-auto flex max-w-[1440px] flex-col divide-y px-4 sm:px-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-ink hover:text-accent flex items-center justify-between py-3.5 text-sm font-medium transition-colors"
              >
                <span>{item.label}</span>
                <ArrowUpRight
                  className="text-ink-muted h-4 w-4 rtl:-scale-x-100"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="bg-accent text-accent-ink hover:bg-accent-hover my-4 inline-flex h-11 items-center justify-center gap-2 px-5 text-sm font-semibold transition-colors sm:hidden"
            >
              <span>{dict.nav.cta}</span>
              <ArrowUpRight
                className="h-4 w-4 rtl:-scale-x-100"
                strokeWidth={2}
                aria-hidden="true"
              />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
