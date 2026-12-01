import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { I18nProvider } from "@/components/providers/i18n-provider";
import {
  LOCALES,
  getDictionary,
  isLocale,
  type Locale,
} from "@/lib/i18n";
import { SITE_URL, absoluteUrl, defaultOpenGraph } from "@/lib/seo";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const dict = getDictionary(locale);
  const canonicalUrl = locale === "kr" ? `${SITE_URL}/kr` : SITE_URL;

  return {
    title: {
      default: dict.seo.siteTitle,
      template: "%s | 101 Auto Group",
    },
    description: dict.seo.siteDescription,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: SITE_URL,
        ko: `${SITE_URL}/kr`,
        "x-default": SITE_URL,
      },
    },
    openGraph: {
      title: dict.seo.siteTitle,
      description: dict.seo.siteDescription,
      url: canonicalUrl,
      siteName: "101 Auto Group",
      type: "website",
      locale: locale === "kr" ? "ko_KR" : "en_US",
      ...defaultOpenGraph,
      images: [
        {
          url: absoluteUrl("/og-image.png"),
          width: 1200,
          height: 630,
          alt: dict.seo.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.seo.siteTitle,
      description: dict.seo.siteDescription,
      images: [absoluteUrl("/og-image.png")],
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dictionary = getDictionary(lang);

  return (
    <I18nProvider locale={lang} dictionary={dictionary}>
      <div data-locale={lang}>{children}</div>
    </I18nProvider>
  );
}
