"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
}

export const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-theme-border rounded-2xl mb-4 overflow-hidden bg-theme-surface">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 flex items-center justify-between text-left group cursor-pointer"
        aria-expanded={isOpen}
      >
        <span className="font-bold text-sm md:text-base text-theme-fg pr-4">
          {question}
        </span>
        <div
          className={`w-8 h-8 shrink-0 rounded-full border flex items-center justify-center transition-all ${
            isOpen
              ? 'bg-theme-accent border-theme-accent text-theme-accent-fg'
              : 'border-theme-border-strong text-theme-fg group-hover:border-theme-accent group-hover:text-theme-accent'
          }`}
        >
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-6 pb-6"
          >
            <p className="text-theme-fg-muted text-sm leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
