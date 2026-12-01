"use client";

import { useCurrentTime } from "@/hooks/use-current-time";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CreditApplicationForm } from "@/components/ui/credit-application-form";
import { useI18n } from "@/components/providers/i18n-provider";

export default function CreditApplicationPage() {
  const currentTime = useCurrentTime();
  const { t } = useI18n();

  return (
    <div className="min-h-screen bg-theme-bg text-theme-fg selection:bg-theme-accent selection:text-theme-accent-fg font-sans">
      <Navbar currentTime={currentTime} />

      <main className="pt-40 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-16 text-center">
            <span className="text-[10px] uppercase font-black tracking-[0.4em] text-theme-accent mb-4 block">
              {t.credit.eyebrow}
            </span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 italic text-theme-fg">
              {t.credit.heading}
            </h1>
            <p className="text-theme-fg-muted max-w-2xl mx-auto text-lg">
              {t.credit.subtitle}
            </p>
          </div>

          <div className="bg-theme-surface-elevated border border-theme-border rounded-[32px] md:rounded-[40px] px-4 py-8 md:p-12 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-theme-accent-soft blur-[120px] rounded-full pointer-events-none" />
            <CreditApplicationForm />
          </div>
        </div>
      </main>

      <Footer currentTime={currentTime} />
    </div>
  );
}
