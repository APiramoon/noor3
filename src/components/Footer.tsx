import { ArrowUp } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import type { Dictionary, Locale } from "@/i18n/types";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  return (
    <footer className="bg-surface text-ink">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="border-border grid gap-10 border-b pb-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandLogo locale={locale} divisionLabel={dict.brand.division} />
            <p className="text-ink-muted mt-5 max-w-md text-xs leading-relaxed">
              {dict.footer.description}
            </p>
            <p className="font-mono-tech text-ink-muted/80 mt-4 text-[10px]" dir="ltr">
              {dict.footer.logoDropHint}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-ink text-xs font-semibold tracking-wider uppercase">
              {dict.footer.columns.company}
            </h3>
            <ul className="text-ink-muted mt-4 space-y-2.5 text-xs">
              <li>
                <a href="#about" className="hover:text-accent">
                  {dict.footer.links.about}
                </a>
              </li>
              <li>
                <a href="#geography" className="hover:text-accent">
                  {dict.footer.links.geography}
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-accent">
                  {dict.footer.links.projects}
                </a>
              </li>
              <li>
                <a href="#emergency" className="hover:text-accent">
                  {dict.footer.links.emergency}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-accent">
                  {dict.footer.links.contact}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-ink text-xs font-semibold tracking-wider uppercase">
              {dict.footer.columns.services}
            </h3>
            <ul className="text-ink-muted mt-4 space-y-2.5 text-xs">
              <li>
                <a href="#services" className="hover:text-accent">
                  {dict.footer.links.piling}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-accent">
                  {dict.footer.links.substructure}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-accent">
                  {dict.footer.links.modules}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-accent">
                  {dict.footer.links.civil}
                </a>
              </li>
              <li>
                <a href="#equipment" className="hover:text-accent">
                  {dict.footer.links.equipment}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-ink text-xs font-semibold tracking-wider uppercase">
              {dict.footer.columns.compliance}
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2">
              {dict.footer.complianceItems.map((item) => (
                <li
                  key={item}
                  className="font-mono-tech border-border bg-ground text-ink-muted border px-3 py-1.5 text-[11px] font-medium"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-ink-muted flex flex-col items-start justify-between gap-4 pt-8 text-xs sm:flex-row sm:items-center">
          <div>
            <p className="text-ink font-medium">{dict.footer.copyright}</p>
            <p className="mt-1 text-[11px]">{dict.footer.placeholderDisclaimer}</p>
          </div>
          <a
            href="#top"
            className="border-border bg-ground text-ink hover:border-accent hover:text-accent inline-flex h-9 shrink-0 items-center gap-1.5 border px-3.5 text-xs font-medium transition-colors"
          >
            <span>{dict.common.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
