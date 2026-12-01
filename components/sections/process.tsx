'use client';

import { Check, MessageSquare, Search, ShieldCheck, Key } from 'lucide-react';
import { motion } from 'motion/react';
import { useI18n } from '@/components/providers/i18n-provider';

const STEP_ICONS = [
    <MessageSquare key="msg" className="w-6 h-6" />,
    <Search key="search" className="w-6 h-6" />,
    <ShieldCheck key="shield" className="w-6 h-6" />,
    <Key key="key" className="w-6 h-6" />,
];

export const Process = ({
    onContactClick,
}: {
    onContactClick?: () => void;
}) => {
    const { t } = useI18n();

    return (
        <section
            id="process"
            className="py-36 bg-theme-bg relative overflow-hidden scroll-mt-24"
        >
            <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                <h2 className="text-4xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 leading-[0.95] text-theme-fg">
                    {t.process.headingLine1} <br />
                    <span className="text-theme-fg-subtle">
                        {t.process.headingLine2}
                    </span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 my-24 text-left">
                    {t.process.steps.map((step, i) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-8 rounded-[32px] bg-theme-surface border border-theme-border flex flex-col hover:border-theme-accent-border transition-all group"
                        >
                            <div className="flex justify-between items-start mb-8">
                                <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-theme-accent">
                                    {step.id}
                                </span>
                                <div className="w-12 h-12 bg-theme-bg border border-theme-border rounded-2xl flex items-center justify-center text-theme-fg group-hover:scale-110 group-hover:border-theme-accent group-hover:text-theme-accent transition-all">
                                    {STEP_ICONS[i]}
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold tracking-tight mb-4 text-theme-accent">
                                {step.title}
                            </h3>
                            <p className="text-sm text-theme-fg-muted leading-relaxed mb-8">
                                {step.description}
                            </p>
                            <ul className="mt-auto space-y-3">
                                {step.features.map((feature) => (
                                    <li
                                        key={feature}
                                        className="flex items-center gap-2 text-[11px] font-bold text-theme-fg-subtle uppercase tracking-wider"
                                    >
                                        <Check className="w-3.5 h-3.5 text-theme-accent shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
