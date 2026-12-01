"use client";

import { useCurrentTime } from "@/hooks/use-current-time";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { useI18n } from "@/components/providers/i18n-provider";

export default function TermsPage() {
  const currentTime = useCurrentTime();
  const { t } = useI18n();

  return (
    <div className="min-h-screen bg-theme-bg text-theme-fg selection:bg-theme-accent selection:text-theme-accent-fg font-sans">
      <Navbar currentTime={currentTime} />

      <main className="pt-40 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-16">
            <span className="text-[10px] uppercase font-black tracking-widest text-theme-accent mb-4 block">
              {t.terms.eyebrow}
            </span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 text-theme-fg">
              {t.terms.heading}
            </h1>
            <p className="text-theme-fg-muted text-sm font-medium">
              {t.terms.lastUpdated}
            </p>
          </div>

          <div className="max-w-none space-y-12">
            {t.terms.sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-3 text-theme-fg">
                  <span className="w-1.5 h-1.5 bg-theme-accent rounded-full" />
                  {section.title}
                </h2>
                <p className="text-theme-fg-muted leading-relaxed">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </main>

      <Footer currentTime={currentTime} />
    </div>
  );
}
