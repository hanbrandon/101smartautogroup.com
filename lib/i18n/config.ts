export const LOCALES = ["en", "kr"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "kr";
}

/**
 * Strips any leading `/en` or `/kr` locale prefix from a pathname.
 */
export function stripLocalePrefix(pathname: string): string {
  if (pathname === "/kr" || pathname === "/en") {
    return "/";
  }
  if (pathname.startsWith("/kr/")) {
    return pathname.slice(3) || "/";
  }
  if (pathname.startsWith("/en/")) {
    return pathname.slice(3) || "/";
  }
  return pathname || "/";
}

/**
 * Builds a localized path:
 * - en (default): `/`, `/credit-application`, `/#services`
 * - kr: `/kr`, `/kr/credit-application`, `/kr/#services`
 */
export function localizePath(path: string, locale: Locale): string {
  if (!path) return locale === "kr" ? "/kr" : "/";
  if (path.startsWith("http") || path.startsWith("mailto:") || path.startsWith("tel:")) {
    return path;
  }

  // Handle hash-only or root-hash links
  if (path.startsWith("#")) {
    return locale === "kr" ? `/kr/${path}` : `/${path}`;
  }

  const [rawPathname, hashPart] = path.split("#");
  const cleanPathname = stripLocalePrefix(rawPathname || "/");
  const hashSuffix = hashPart ? `#${hashPart}` : "";

  if (locale === "en") {
    return `${cleanPathname}${hashSuffix}`;
  }

  if (cleanPathname === "/") {
    return hashSuffix ? `/kr/${hashSuffix}` : "/kr";
  }

  return `/kr${cleanPathname}${hashSuffix}`;
}

/**
 * Parses the HTTP `Accept-Language` header respecting quality weights (`q=`).
 * Returns `"kr"` if Korean (`ko` / `ko-KR`) is the highest-priority preferred language.
 */
export function detectLocaleFromAcceptLanguage(header: string | null): Locale {
  if (!header) return DEFAULT_LOCALE;

  const languages = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const qParam = params.find((p) => p.trim().startsWith("q="));
      const q = qParam ? parseFloat(qParam.trim().slice(2)) : 1.0;
      return {
        tag: tag.trim().toLowerCase(),
        q: Number.isNaN(q) ? 0 : q,
      };
    })
    .filter((item) => item.tag.length > 0 && item.q > 0)
    .sort((a, b) => b.q - a.q);

  if (languages.length === 0) return DEFAULT_LOCALE;

  // Check if the highest-priority language is Korean
  const topLang = languages[0].tag;
  if (topLang === "ko" || topLang.startsWith("ko-")) {
    return "kr";
  }

  return DEFAULT_LOCALE;
}
