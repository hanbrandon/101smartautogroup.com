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
  const path = locale === "kr" ? "/kr/credit-application" : "/credit-application";

  return {
    title: dict.seo.creditTitle,
    description: dict.seo.creditDescription,
    alternates: {
      canonical: `${SITE_URL}${path}`,
      languages: {
        en: `${SITE_URL}/credit-application`,
        ko: `${SITE_URL}/kr/credit-application`,
        "x-default": `${SITE_URL}/credit-application`,
      },
    },
    openGraph: {
      title: `${dict.seo.creditTitle} | 101 Auto Group`,
      description: dict.seo.creditDescription,
      url: `${SITE_URL}${path}`,
      images: [absoluteUrl("/og-image.png")],
    },
    twitter: {
      card: "summary_large_image",
      title: `${dict.seo.creditTitle} | 101 Auto Group`,
      description: dict.seo.creditDescription,
      images: [absoluteUrl("/og-image.png")],
    },
  };
}

export default function CreditApplicationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
