import { cookies, headers } from "next/headers";
import { HomePage } from "@/components/HomePage";
import { LOCALE_COOKIE_NAME, isValidLocale, resolveLocale } from "@/i18n";
import { brandConfig } from "@/config/brand";

export default async function RootPage() {
  const headerStore = await headers();
  const headerLocale = headerStore.get("x-noor-locale");
  let locale = brandConfig.defaultLocale;

  if (isValidLocale(headerLocale)) {
    locale = headerLocale;
  } else {
    const cookieStore = await cookies();
    locale = resolveLocale(cookieStore.get(LOCALE_COOKIE_NAME)?.value ?? brandConfig.defaultLocale);
  }

  return <HomePage locale={locale} />;
}
