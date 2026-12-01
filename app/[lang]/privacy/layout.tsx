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
  const path = locale === "kr" ? "/kr/privacy" : "/privacy";

  return {
    title: dict.seo.privacyTitle,
    description: dict.seo.privacyDescription,
    alternates: {
      canonical: `${SITE_URL}${path}`,
      languages: {
        en: `${SITE_URL}/privacy`,
        ko: `${SITE_URL}/kr/privacy`,
        "x-default": `${SITE_URL}/privacy`,
      },
    },
    robots: { index: false, follow: true },
    openGraph: {
      title: `${dict.seo.privacyTitle} | 101 Auto Group`,
      description: dict.seo.privacyDescription,
      url: `${SITE_URL}${path}`,
      images: [absoluteUrl("/og-image.png")],
    },
    twitter: {
      card: "summary_large_image",
      title: `${dict.seo.privacyTitle} | 101 Auto Group`,
      description: dict.seo.privacyDescription,
      images: [absoluteUrl("/og-image.png")],
    },
  };
}

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
