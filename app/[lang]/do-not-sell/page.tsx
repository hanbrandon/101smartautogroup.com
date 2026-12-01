"use client";

import { useState, useEffect } from "react";
import { useCurrentTime } from "@/hooks/use-current-time";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Zap, CheckCircle2, Loader2, Scale, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/components/providers/i18n-provider";

export default function DoNotSellPage() {
  const currentTime = useCurrentTime();
  const { t, localizePath } = useI18n();
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [isOptedOut, setIsOptedOut] = useState(false);

  useEffect(() => {
    const optedOut = localStorage.getItem("101-privacy-opt-out");
    if (optedOut === "true") setIsOptedOut(true);

    // @ts-ignore
    if (navigator.globalPrivacyControl === true) {
      localStorage.setItem("101-privacy-opt-out", "true");
      setIsOptedOut(true);
    }
  }, []);

  const handleOptOut = () => {
    setStatus("loading");
    setTimeout(() => {
      localStorage.setItem("101-privacy-opt-out", "true");
      setIsOptedOut(true);
      setStatus("idle");
    }, 800);
  };

  const handleReset = () => {
    localStorage.removeItem("101-privacy-opt-out");
    setIsOptedOut(false);
  };

  return (
    <div className="min-h-screen bg-theme-bg text-theme-fg selection:bg-theme-accent selection:text-theme-accent-fg font-sans">
      <Navbar currentTime={currentTime} />

      <main className="pt-40 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          <header className="mb-16">
            <div className="flex items-center gap-3 text-theme-accent mb-6">
              <Scale size={16} />
              <span className="text-[10px] font-black tracking-[0.4em] uppercase">
                {t.doNotSell.eyebrow}
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 italic text-theme-fg">
              {t.doNotSell.headingLine1} <br />
              <span className="text-theme-fg-subtle">{t.doNotSell.headingLine2}</span>
            </h1>
            <p className="text-theme-fg-muted text-sm font-medium">
              {t.doNotSell.lastUpdated}
            </p>
          </header>

          <div className="space-y-12">
            {/* 1. One-Click Fast Opt-Out */}
            <section className="bg-theme-surface border border-theme-border p-8 md:p-12 rounded-[40px] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-theme-accent-soft blur-[80px] rounded-full pointer-events-none" />
              <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
                <div className="flex-1 text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-3 mb-4 text-theme-accent">
                    <Zap size={20} className="fill-theme-accent" />
                    <h3 className="text-xl font-bold uppercase tracking-wider">
                      {t.doNotSell.fastOptOutTitle}
                    </h3>
                  </div>
                  <p className="text-theme-fg-muted leading-relaxed max-w-md">
                    {t.doNotSell.fastOptOutBody}
                  </p>
                </div>

                <div className="w-full md:w-auto">
                  {isOptedOut ? (
                    <div className="bg-theme-accent-soft border border-theme-accent-border rounded-3xl p-8 text-center px-12 min-w-[280px]">
                      <CheckCircle2
                        size={32}
                        className="text-theme-accent mx-auto mb-4"
                      />
                      <p className="text-sm font-bold text-theme-accent mb-2 uppercase tracking-tighter">
                        {t.doNotSell.shieldActive}
                      </p>
                      <button
                        onClick={handleReset}
                        className="text-[10px] font-black tracking-widest uppercase text-theme-fg-subtle hover:text-theme-fg transition-colors cursor-pointer"
                      >
                        {t.doNotSell.resetPreferences}
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={handleOptOut}
                      disabled={status === "loading"}
                      className="w-full md:w-64 bg-theme-primary text-theme-primary-fg py-8 rounded-3xl flex flex-col items-center justify-center hover:bg-theme-accent hover:text-theme-accent-fg transition-all active:scale-95 group shadow-xl cursor-pointer"
                    >
                      {status === "loading" ? (
                        <Loader2 size={24} className="animate-spin" />
                      ) : (
                        <>
                          <span className="text-xl font-black uppercase tracking-tight">
                            {t.doNotSell.oneClick}
                          </span>
                          <span className="text-[10px] font-bold opacity-70 uppercase mt-1">
                            {t.doNotSell.activateProtection}
                          </span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </section>

            {/* 2. Policy Text */}
            <div className="max-w-none space-y-12 bg-theme-surface p-8 md:p-12 rounded-[40px] border border-theme-border">
              <section>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-3 text-theme-fg">
                  <span className="w-1.5 h-1.5 bg-theme-accent rounded-full" />
                  {t.doNotSell.rightsTitle}
                </h2>
                <p className="text-theme-fg-muted leading-relaxed">
                  {t.doNotSell.rightsBody}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-3 text-theme-fg">
                  <span className="w-1.5 h-1.5 bg-theme-accent rounded-full" />
                  {t.doNotSell.dataUsageTitle}
                </h2>
                <p className="text-theme-fg-muted leading-relaxed">
                  {t.doNotSell.dataUsageBody}
                </p>
              </section>
            </div>

            {/* 3. Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
              <div className="bg-theme-surface border border-theme-border p-8 rounded-[32px] flex items-center gap-6">
                <div className="w-12 h-12 rounded-2xl bg-theme-accent-soft flex items-center justify-center text-theme-accent">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black tracking-widest uppercase text-theme-fg-subtle mb-1">
                    {t.doNotSell.emailSupport}
                  </p>
                  <p className="text-sm font-medium text-theme-fg">
                    hello@101smartautogroup.com
                  </p>
                </div>
              </div>
              <div className="bg-theme-surface border border-theme-border p-8 rounded-[32px] flex items-center gap-6">
                <div className="w-12 h-12 rounded-2xl bg-theme-accent-soft flex items-center justify-center text-theme-accent">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black tracking-widest uppercase text-theme-fg-subtle mb-1">
                    {t.doNotSell.locationLabel}
                  </p>
                  <p className="text-sm font-medium text-theme-fg">
                    {t.doNotSell.locationValue}
                  </p>
                </div>
              </div>
            </div>

            <footer className="pt-12">
              <Link
                href={localizePath("/")}
                className="inline-flex items-center gap-2 text-theme-fg-muted hover:text-theme-accent transition-colors uppercase text-[10px] font-black tracking-widest"
              >
                {t.doNotSell.backToHome}
              </Link>
            </footer>
          </div>
        </div>
      </main>

      <Footer currentTime={currentTime} />
    </div>
  );
}
