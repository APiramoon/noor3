import { existsSync, readFileSync } from "fs";
import path from "path";
import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { ThemeProvider } from "@/components/ThemeProvider";
import {
  LOCALE_COOKIE_NAME,
  getDictionary,
  getDirection,
  isValidLocale,
  resolveLocale,
} from "@/i18n";
import { brandConfig } from "@/config/brand";
import "./globals.css";

async function detectLocale() {
  const headerStore = await headers();
  const headerLocale = headerStore.get("x-noor-locale");
  if (isValidLocale(headerLocale)) {
    return headerLocale;
  }
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get(LOCALE_COOKIE_NAME)?.value;
  return resolveLocale(cookieLocale ?? brandConfig.defaultLocale);
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await detectLocale();
  const dict = getDictionary(locale);

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    metadataBase: new URL(brandConfig.contact.siteUrl),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        fa: "/fa",
        en: "/en",
      },
    },
    openGraph: {
      title: dict.meta.ogTitle,
      description: dict.meta.ogDescription,
      type: "website",
      locale: locale === "fa" ? "fa_IR" : "en_US",
      siteName: locale === "fa" ? brandConfig.nameFa : brandConfig.nameEn,
    },
  };
}

const zeroFlashScript = `
(function() {
  try {
    var storedTheme = localStorage.getItem('noor_theme');
    var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var resolved = storedTheme === 'dark' || storedTheme === 'light'
      ? storedTheme
      : (systemDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', resolved);

    var path = window.location.pathname || '/';
    var seg = path.split('/').filter(Boolean)[0];
    var targetLocale = (seg === 'en' || seg === 'fa') ? seg : null;
    if (targetLocale) {
      document.documentElement.setAttribute('lang', targetLocale);
      document.documentElement.setAttribute('dir', targetLocale === 'fa' ? 'rtl' : 'ltr');
    }
  } catch (e) {}
})();
`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await detectLocale();
  const dir = getDirection(locale);
  const iranSansCssPath = path.join(process.cwd(), "public", "fonts", "iransansx", "iransansx.css");
  const iranSansCss =
    locale === "fa" && existsSync(iranSansCssPath) ? readFileSync(iranSansCssPath, "utf8") : null;

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: zeroFlashScript }} />
        {iranSansCss && <style dangerouslySetInnerHTML={{ __html: iranSansCss }} />}
      </head>
      <body className="bg-ground text-ink min-h-screen antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
