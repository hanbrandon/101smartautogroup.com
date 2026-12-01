"use client";

import { FAQItem } from "@/components/ui/faq-item";
import { useI18n } from "@/components/providers/i18n-provider";

export const FAQ = () => {
  const { t } = useI18n();
  const items = t.faq.items;

  return (
    <section className="py-36 scroll-mt-24" id="faq">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-7xl lg:text-8xl font-bold tracking-[-0.04em] text-center mb-28 leading-[0.95] text-theme-fg">
          {t.faq.headingLine1} <br className="hidden md:block" /> {t.faq.headingLine2}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 items-start">
          <div className="flex flex-col gap-4">
            {items.slice(0, Math.ceil(items.length / 2)).map((faq) => (
              <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>
          <div className="flex flex-col gap-4">
            {items.slice(Math.ceil(items.length / 2)).map((faq) => (
              <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
