import { NextRequest, NextResponse } from "next/server";
import {
  LOCALE_COOKIE,
  detectLocaleFromAcceptLanguage,
  isLocale,
} from "@/lib/i18n/config";

const CANONICAL_HOST = "101smartauto.com";

const PUBLIC_FILE_REGEX = /\.[^/]+$/;

export function middleware(request: NextRequest) {
  const url = request.nextUrl;
  const host = request.headers.get("host")?.split(":")[0] ?? url.hostname;
  const forwardedProto = request.headers.get("x-forwarded-proto");
  const isCanonicalHost = host === CANONICAL_HOST;
  const isWww = host === `www.${CANONICAL_HOST}`;
  const shouldNormalizeHost = isCanonicalHost || isWww;
  const isHttp = url.protocol === "http:" || forwardedProto === "http";

  // 1. Canonical host & HTTPS enforcement
  if (shouldNormalizeHost && (isHttp || isWww)) {
    const redirectUrl = new URL(
      `${url.pathname}${url.search}`,
      `https://${CANONICAL_HOST}`,
    );
    return NextResponse.redirect(redirectUrl, 301);
  }

  const { pathname } = url;

  // 2. Skip API, Sanity Studio, internal Next.js routes, temp route, and static files
  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/studio") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/temp") ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    PUBLIC_FILE_REGEX.test(pathname)
  ) {
    return NextResponse.next();
  }

  // 3. Redirect explicit `/en` or `/en/...` to clean default URL `/`
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const stripped = pathname === "/en" ? "/" : pathname.slice(3);
    const redirectUrl = url.clone();
    redirectUrl.pathname = stripped;
    return NextResponse.redirect(redirectUrl, 307);
  }

  // 4. `/kr` or `/kr/...` renders Korean directly
  if (pathname === "/kr" || pathname.startsWith("/kr/")) {
    const response = NextResponse.next();
    response.headers.set("Vary", "Accept-Language, Cookie");
    return response;
  }

  // 5. Default (unprefixed) paths: check explicit cookie preference first, then browser Accept-Language
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  let targetLocale: "en" | "kr" = "en";

  if (isLocale(cookieLocale)) {
    targetLocale = cookieLocale;
  } else {
    targetLocale = detectLocaleFromAcceptLanguage(
      request.headers.get("accept-language"),
    );
  }

  if (targetLocale === "kr") {
    const redirectUrl = url.clone();
    redirectUrl.pathname = pathname === "/" ? "/kr" : `/kr${pathname}`;
    const response = NextResponse.redirect(redirectUrl, 307);
    response.headers.set("Vary", "Accept-Language, Cookie");
    return response;
  }

  // 6. Rewrite default English routes internally to `/en/...` while keeping clean URLs
  const rewriteUrl = url.clone();
  rewriteUrl.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
  const response = NextResponse.rewrite(rewriteUrl);
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
