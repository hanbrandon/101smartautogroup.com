"use client";

import { motion } from 'motion/react';
import { useI18n } from '@/components/providers/i18n-provider';

export const ValueProposition = () => {
  const { t } = useI18n();

  return (
    <section className="py-36">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.98] mb-20 text-center md:text-left text-theme-fg"
        >
          {t.valueProp.headingLines.map((line, idx) => (
            <span key={idx} className="block">
              {line}
            </span>
          ))}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 text-sm md:text-base text-theme-fg-muted pt-12 border-t border-theme-border">
          <div className="space-y-4">
            <p className="font-bold text-theme-accent uppercase tracking-widest text-xs">
              {t.valueProp.missionTitle}
            </p>
            <p className="leading-relaxed">{t.valueProp.missionBody}</p>
          </div>
          <div className="space-y-4">
            <p className="font-bold text-theme-accent uppercase tracking-widest text-xs">
              {t.valueProp.expertiseTitle}
            </p>
            <p className="leading-relaxed">{t.valueProp.expertiseBody}</p>
          </div>
          <div className="space-y-4">
            <p className="font-bold text-theme-accent uppercase tracking-widest text-xs">
              {t.valueProp.advantageTitle}
            </p>
            <p className="leading-relaxed">{t.valueProp.advantageBody}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
