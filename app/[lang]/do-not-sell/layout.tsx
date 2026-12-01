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
  const path = locale === "kr" ? "/kr/do-not-sell" : "/do-not-sell";

  return {
    title: dict.seo.doNotSellTitle,
    description: dict.seo.doNotSellDescription,
    alternates: {
      canonical: `${SITE_URL}${path}`,
      languages: {
        en: `${SITE_URL}/do-not-sell`,
        ko: `${SITE_URL}/kr/do-not-sell`,
        "x-default": `${SITE_URL}/do-not-sell`,
      },
    },
    robots: { index: false, follow: true },
    openGraph: {
      title: `${dict.seo.doNotSellTitle} | 101 Auto Group`,
      description: dict.seo.doNotSellDescription,
      url: `${SITE_URL}${path}`,
      images: [absoluteUrl("/og-image.png")],
    },
    twitter: {
      card: "summary_large_image",
      title: `${dict.seo.doNotSellTitle} | 101 Auto Group`,
      description: dict.seo.doNotSellDescription,
      images: [absoluteUrl("/og-image.png")],
    },
  };
}

export default function DoNotSellLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
