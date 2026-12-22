import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE_NAME, isValidLocale, DEFAULT_LOCALE } from "@/i18n";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/images") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[0];

  const requestHeaders = new Headers(request.headers);
  let activeLocale = DEFAULT_LOCALE;
  let shouldSetCookie = false;

  if (isValidLocale(firstSegment)) {
    activeLocale = firstSegment;
    shouldSetCookie = request.cookies.get(LOCALE_COOKIE_NAME)?.value !== firstSegment;
  } else {
    const cookieLocale = request.cookies.get(LOCALE_COOKIE_NAME)?.value;
    if (isValidLocale(cookieLocale)) {
      activeLocale = cookieLocale;
    } else {
      activeLocale = DEFAULT_LOCALE;
    }
  }

  requestHeaders.set("x-noor-locale", activeLocale);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  if (shouldSetCookie) {
    response.cookies.set(LOCALE_COOKIE_NAME, activeLocale, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/).*)"],
};
