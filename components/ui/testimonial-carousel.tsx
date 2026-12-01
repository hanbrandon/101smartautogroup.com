"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '@/constants';
import { useI18n } from '@/components/providers/i18n-provider';

export const TestimonialCarousel = () => {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);
  const items = t.partner.testimonials;

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [items.length]);

  const current = items[index];
  const avatar = TESTIMONIALS[index]?.avatar ?? TESTIMONIALS[0].avatar;

  return (
    <div className="relative h-full flex flex-col justify-between">
      {/* Pagination Dots */}
      <div className="flex gap-1.5 mb-10">
        {items.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-700 ${
              i === index ? 'bg-theme-accent w-5' : 'bg-theme-border-strong w-1.5'
            }`}
          />
        ))}
      </div>

      <div className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col h-full justify-between"
          >
            <p className="text-xl md:text-2xl font-bold tracking-tight leading-snug text-theme-fg">
              {current.quote}
            </p>

            <div className="flex items-center justify-between mt-12">
              <div className="flex items-center gap-4">
                <img
                  src={avatar}
                  alt={current.author}
                  className="w-10 h-10 rounded-full object-cover grayscale border border-theme-border"
                  referrerPolicy="no-referrer"
                />
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-tight text-theme-fg">
                    {current.author}
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-tight text-theme-fg-subtle">
                    {current.company}
                  </span>
                </div>
              </div>
              <div className="text-[10px] font-black italic tracking-tighter text-theme-accent uppercase">
                {current.logo}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
