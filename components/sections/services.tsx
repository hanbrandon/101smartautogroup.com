"use client";

import { Car, Search, ShieldCheck, CreditCard, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/components/providers/i18n-provider";

const SERVICE_ICONS = [Search, ShieldCheck, CreditCard, Car];

export const Services = () => {
  const { t } = useI18n();

  return (
    <section id="services" className="py-36 text-center scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-20 leading-[0.88] text-theme-fg/90 select-none uppercase">
          {t.services.heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {t.services.items.map((item, idx) => {
            const Icon = SERVICE_ICONS[idx] ?? Car;
            const isHighlighted = idx === 0;

            return (
              <div
                key={item.title}
                className={
                  isHighlighted
                    ? "p-10 rounded-[32px] bg-theme-primary text-theme-primary-fg group hover:bg-theme-primary-hover transition-colors shadow-lg"
                    : "p-10 rounded-[32px] bg-theme-surface border border-theme-border group hover:border-theme-accent-border transition-colors text-theme-fg"
                }
              >
                <div
                  className={
                    isHighlighted
                      ? "w-12 h-12 bg-theme-accent text-theme-accent-fg rounded-xl flex items-center justify-center mb-10"
                      : "w-12 h-12 bg-theme-primary text-theme-primary-fg rounded-xl flex items-center justify-center mb-10"
                  }
                >
                  <Icon />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-theme-accent">
                  {item.title}
                </h3>
                <p
                  className={
                    isHighlighted
                      ? "text-theme-primary-fg/75 mb-8 leading-relaxed"
                      : "text-theme-fg-muted mb-8 leading-relaxed"
                  }
                >
                  {item.description}
                </p>
                <ArrowUpRight className="w-6 h-6 ml-auto text-theme-accent" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
