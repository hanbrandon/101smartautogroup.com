import type { Metadata } from "next";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { SITE_URL, absoluteUrl } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const dict = getDictionary(locale);
  const path = locale === "kr" ? "/kr/terms" : "/terms";

  return {
    title: dict.seo.termsTitle,
    description: dict.seo.termsDescription,
    alternates: {
      canonical: `${SITE_URL}${path}`,
      languages: {
        en: `${SITE_URL}/terms`,
        ko: `${SITE_URL}/kr/terms`,
        "x-default": `${SITE_URL}/terms`,
      },
    },
    robots: { index: false, follow: true },
    openGraph: {
      title: `${dict.seo.termsTitle} | 101 Auto Group`,
      description: dict.seo.termsDescription,
      url: `${SITE_URL}${path}`,
      images: [absoluteUrl("/og-image.png")],
    },
    twitter: {
      card: "summary_large_image",
      title: `${dict.seo.termsTitle} | 101 Auto Group`,
      description: dict.seo.termsDescription,
      images: [absoluteUrl("/og-image.png")],
    },
  };
}

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
