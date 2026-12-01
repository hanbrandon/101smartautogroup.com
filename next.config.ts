import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "base-uri 'self'",
      "frame-ancestors 'none'",
      "object-src 'none'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://static.cloudflareinsights.com https://*.sanity.io",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://api.fontshare.com",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data: https://fonts.gstatic.com https://cdn.fontshare.com https://api.fontshare.com",
      "connect-src 'self' https://www.google-analytics.com https://www.googletagmanager.com https://cloudflareinsights.com https://*.cloudflareinsights.com https://*.sanity.io https://*.apicdn.sanity.io",
      "form-action 'self'",
      "upgrade-insecure-requests",
    ].join("; "),
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
];

const pageCacheHeader = {
  key: "Cache-Control",
  value: "public, max-age=0, s-maxage=31536000, stale-while-revalidate=86400",
};

const varyLocaleHeader = {
  key: "Vary",
  value: "Accept-Language, Cookie",
};

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/",
        headers: [varyLocaleHeader],
      },
      {
        source: "/kr",
        headers: [pageCacheHeader],
      },
      {
        source: "/credit-application",
        headers: [varyLocaleHeader],
      },
      {
        source: "/kr/credit-application",
        headers: [pageCacheHeader],
      },
      {
        source: "/sitemap.xml",
        headers: [pageCacheHeader],
      },
      {
        source: "/robots.txt",
        headers: [pageCacheHeader],
      },
    ];
  },
};

export default nextConfig;
