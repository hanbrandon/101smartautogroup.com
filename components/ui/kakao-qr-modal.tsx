'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight } from 'lucide-react';
import { useI18n } from '@/components/providers/i18n-provider';

export const KAKAO_OPEN_CHAT_URL = 'https://open.kakao.com/o/sS88GuZi';
export const KAKAO_QR_IMAGE = '/images/kakao-qr.png';

interface KakaoQrModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const KakaoQrModal = ({ isOpen, onClose }: KakaoQrModalProps) => {
    const { t } = useI18n();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    if (!mounted) return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="fixed inset-0 z-[400] bg-black/50 backdrop-blur-md flex items-center justify-center p-6"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.94, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.94, y: 12 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-sm bg-theme-surface-elevated border border-theme-border rounded-[32px] p-8 shadow-2xl text-center text-theme-fg"
                    >
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close"
                            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-theme-surface hover:bg-theme-surface-muted border border-theme-border flex items-center justify-center text-theme-fg-muted hover:text-theme-fg transition-colors cursor-pointer"
                        >
                            <X size={18} />
                        </button>

                        <span className="inline-block text-[10px] font-black uppercase tracking-[0.25em] text-theme-accent mb-2">
                            {t.contact.kakaoQrBadge}
                        </span>
                        <h3 className="text-2xl font-bold tracking-tight text-theme-fg mb-2">
                            {t.contact.kakaoQrTitle}
                        </h3>
                        <p className="text-sm text-theme-fg-muted leading-relaxed mb-6">
                            {t.contact.kakaoQrSubtitle}
                        </p>

                        <div className="mx-auto w-56 h-56 p-3 bg-white rounded-3xl border border-theme-border shadow-sm mb-5 flex items-center justify-center">
                            <img
                                src={KAKAO_QR_IMAGE}
                                alt={t.contact.kakaoQrTitle}
                                className="w-full h-full object-contain rounded-2xl"
                            />
                        </div>

                        <p className="text-sm font-bold text-theme-fg mb-6">
                            {t.contact.kakaoQrIdLabel}
                        </p>

                        <a
                            href={KAKAO_OPEN_CHAT_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full h-[52px] px-5 inline-flex items-center justify-center gap-2 bg-[#FEE500] hover:bg-[#F5DC00] text-[#191919] rounded-2xl font-bold text-sm transition-all active:scale-[0.98] shadow-sm cursor-pointer"
                        >
                            <span>{t.contact.kakaoQrOpenLink}</span>
                            <ArrowUpRight className="w-4 h-4 shrink-0" />
                        </a>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body,
    );
};
