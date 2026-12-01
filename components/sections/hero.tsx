'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Sparkles, Mail, Phone } from 'lucide-react';
import { useI18n } from '@/components/providers/i18n-provider';
import {
    KakaoQrModal,
    KAKAO_OPEN_CHAT_URL,
} from '@/components/ui/kakao-qr-modal';

export const Hero = () => {
    const { t } = useI18n();
    const heroRef = useRef<HTMLElement>(null);
    const [isKakaoQrOpen, setIsKakaoQrOpen] = useState(false);

    const phone = process.env.NEXT_PUBLIC_PHONE;
    const phoneHref = phone?.replace(/[^\d+]/g, '');
    const email = process.env.NEXT_PUBLIC_EMAIL;

    const scrollToDeals = () => {
        const element = document.getElementById('gallery');
        if (element) {
            const top = element.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({
                top: top - 40,
                behavior: 'smooth',
            });
        }
    };

    return (
        <section
            id="hero"
            ref={heroRef}
            className="sticky top-0 min-h-screen flex flex-col items-center justify-between pt-28 md:pt-36 pb-8 overflow-hidden z-0 bg-theme-bg"
        >
            {/* Subtle accent glow */}
            <div className="absolute -top-32 right-0 w-[600px] h-[600px] bg-theme-accent-soft rounded-full blur-[140px] pointer-events-none" />

            {/* Top Content: HeroIntroHeading */}
            <div className="relative z-30 w-full max-w-7xl mx-auto px-6 my-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="flex flex-col items-start gap-5"
                >
                    {/* Status Text Above Title */}
                    <div className="text-[12px] md:text-[14px] font-semibold uppercase tracking-[0.16em] flex items-center gap-4">
                        <span className="text-theme-fg-muted flex flex-wrap items-center gap-x-3 gap-y-1.5">
                            <span className="whitespace-nowrap text-theme-fg font-bold">
                                101 Auto Group
                            </span>
                            <span className="w-1.5 h-1.5 rounded-full bg-theme-accent" />
                            <span className="whitespace-nowrap">Jake Kim</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-theme-accent" />
                            <span>{t.hero.badgeRole}</span>
                        </span>
                    </div>

                    <h1 className="text-[36px] sm:text-[44px] md:text-[58px] font-[650] leading-[1.12] text-theme-fg select-none max-w-3xl tracking-[-0.03em] normal-case antialiased break-keep">
                        <motion.span
                            animate={{ opacity: [1, 0.85, 1] }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                            className="text-theme-accent inline-block"
                        >
                            {t.hero.titleLine1}
                            {t.hero.titleLine1Break && (
                                <>
                                    {' '}
                                    <br className="sm:hidden" />
                                    {t.hero.titleLine1Break}
                                </>
                            )}
                        </motion.span>
                        <br />
                        <motion.span
                            animate={{ opacity: [1, 0.85, 1] }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: 'easeInOut',
                                delay: 0.5,
                            }}
                            className="text-theme-fg inline-block"
                        >
                            {t.hero.titleLine2} <br className="sm:hidden" />
                            {t.hero.titleLine2Break}
                        </motion.span>
                    </h1>

                    <motion.p
                        animate={{ opacity: [1, 0.85, 1] }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: 1,
                        }}
                        className="text-[16px] sm:text-[18px] md:text-[21px] text-theme-fg-muted font-medium max-w-2xl leading-relaxed break-keep"
                    >
                        {t.hero.subtitle}
                    </motion.p>

                    {/* Hero Action Buttons: Balanced 2x2 Grid on Desktop/Tablet, Clean Stack on Mobile */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 w-full max-w-xl">
                        {/* 1. Deals of the Month */}
                        <button
                            type="button"
                            onClick={scrollToDeals}
                            className="w-full h-[56px] px-5 inline-flex items-center justify-between gap-3 bg-theme-accent hover:bg-theme-accent-hover text-theme-accent-fg rounded-[18px] font-bold text-[15px] tracking-[-0.02em] active:scale-[0.98] transition-all shadow-md cursor-pointer group"
                        >
                            <span className="inline-flex items-center gap-2.5 min-w-0">
                                <Sparkles className="w-4 h-4 shrink-0" />
                                <span className="truncate">
                                    {t.hero.ctaSpecialDeals}
                                </span>
                            </span>
                            <ArrowUpRight className="w-4 h-4 shrink-0 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </button>

                        {/* 2. Phone */}
                        <a
                            href={phoneHref ? `tel:${phoneHref}` : '#contact'}
                            className="w-full h-[56px] px-5 inline-flex items-center justify-between gap-3 bg-theme-primary hover:bg-theme-primary-hover text-theme-primary-fg rounded-[18px] font-bold text-[15px] tracking-[-0.02em] active:scale-[0.98] transition-all shadow-sm cursor-pointer group"
                        >
                            <span className="inline-flex items-center gap-2.5 min-w-0">
                                <Phone className="w-4 h-4 shrink-0" />
                                <span className="truncate">
                                    {phone || t.hero.ctaPhone}
                                </span>
                            </span>
                            <ArrowUpRight className="w-4 h-4 shrink-0 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>

                        {/* 3. Email */}
                        <a
                            href={email ? `mailto:${email}` : '#contact'}
                            className="w-full h-[56px] px-5 inline-flex items-center justify-between gap-3 bg-theme-surface hover:bg-theme-surface-muted border border-theme-border hover:border-theme-accent text-theme-fg rounded-[18px] font-bold text-[15px] tracking-[-0.02em] active:scale-[0.98] transition-all cursor-pointer group"
                        >
                            <span className="inline-flex items-center gap-2.5 min-w-0">
                                <Mail className="w-4 h-4 shrink-0 text-theme-accent" />
                                <span className="truncate">
                                    {email || t.hero.ctaEmail}
                                </span>
                            </span>
                            <ArrowUpRight className="w-4 h-4 shrink-0 text-theme-fg-subtle group-hover:text-theme-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </a>

                        {/* 4. KakaoTalk (Desktop: QR Modal / Mobile: Direct Open Chat) */}
                        <a
                            href={KAKAO_OPEN_CHAT_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => {
                                if (
                                    typeof window !== 'undefined' &&
                                    window.innerWidth >= 768
                                ) {
                                    e.preventDefault();
                                    setIsKakaoQrOpen(true);
                                }
                            }}
                            className="w-full h-[56px] px-5 inline-flex items-center justify-between gap-3 bg-[#FEE500] hover:bg-[#F5DC00] text-[#191919] rounded-[18px] font-bold text-[15px] tracking-[-0.02em] active:scale-[0.98] transition-all shadow-sm cursor-pointer group"
                        >
                            <span className="inline-flex items-center gap-2.5 min-w-0">
                                <KakaoIcon />
                                <span className="truncate">
                                    {t.hero.ctaKakao}
                                </span>
                            </span>
                            <ArrowUpRight className="w-4 h-4 shrink-0 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                    </div>
                </motion.div>
            </div>

            <KakaoQrModal
                isOpen={isKakaoQrOpen}
                onClose={() => setIsKakaoQrOpen(false)}
            />

            {/* Scroll Button - Center Bottom */}
            <div className="relative z-30 w-full flex justify-center items-center pt-10 pb-2">
                <motion.div
                    whileHover={{ y: 5 }}
                    className="flex flex-col items-center gap-3 cursor-pointer group"
                    onClick={scrollToDeals}
                >
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-[12px] md:text-[13px] uppercase font-bold tracking-[0.2em] text-theme-fg-muted group-hover:text-theme-accent transition-colors">
                            {t.hero.scrollToExplore}
                        </span>
                        <ArrowDown className="w-3.5 h-4 text-theme-accent animate-bounce" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

const KakaoIcon = () => (
    <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
    >
        <path d="M12 3C6.477 3 2 6.463 2 10.735c0 2.752 1.842 5.166 4.614 6.53-.153.548-.986 3.526-1.018 3.757 0 0-.02.166.088.23.108.063.235.014.235.014.31-.043 3.59-2.347 4.156-2.748.622.09 1.265.137 1.925.137 5.523 0 10-3.463 10-7.735S17.523 3 12 3z" />
    </svg>
);
