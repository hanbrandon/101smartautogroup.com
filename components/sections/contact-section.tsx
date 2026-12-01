'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
    Send,
    Loader2,
    CheckCircle2,
    Car,
    BadgeDollarSign,
    Info,
    ArrowUpRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useI18n } from '@/components/providers/i18n-provider';
import {
    KakaoQrModal,
    KAKAO_OPEN_CHAT_URL,
    KAKAO_QR_IMAGE,
} from '@/components/ui/kakao-qr-modal';

const COLORS = [
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Black', hex: '#000000' },
    { name: 'Silver', hex: '#C0C0C0' },
    { name: 'Grey', hex: '#808080' },
    { name: 'Blue', hex: '#0000FF' },
    { name: 'Red', hex: '#FF0000' },
    { name: 'Brown', hex: '#A52A2A' },
    { name: 'Gold', hex: '#FFD700' },
    { name: 'Beige', hex: '#F5F5DC' },
    { name: 'Green', hex: '#008000' },
    { name: 'Orange', hex: '#FFA500' },
    { name: 'Other', hex: 'transparent' },
] as const;

export const ContactSection = () => {
    const { t } = useI18n();
    const [activeTab, setActiveTab] = useState<'new_car' | 'sell_car'>(
        'new_car',
    );
    const [status, setStatus] = useState<
        'idle' | 'loading' | 'success' | 'error'
    >('idle');
    const [isKakaoQrOpen, setIsKakaoQrOpen] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
        make: '',
        model: '',
        purchaseType: 'lease',
        vin: '',
        mileage: '',
        exteriorColor: '',
        accidentHistory: 'No Accidents',
        financialStatus: 'Finance / Loan',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (
            typeof window !== 'undefined' &&
            (window as any).gtag_report_conversion
        ) {
            (window as any).gtag_report_conversion();
        }

        setStatus('loading');

        const data =
            activeTab === 'new_car'
                ? {
                      make: formData.make,
                      model: formData.model,
                      purchaseType: formData.purchaseType,
                  }
                : {
                      vin: formData.vin,
                      mileage: formData.mileage,
                      exteriorColor: formData.exteriorColor,
                      accidentHistory: formData.accidentHistory,
                      financialStatus: formData.financialStatus,
                  };

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    message: formData.message,
                    type: activeTab,
                    data: data,
                }),
            });

            if (response.ok) {
                setStatus('success');
                setTimeout(() => {
                    setStatus('idle');
                    setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        message: '',
                        make: '',
                        model: '',
                        purchaseType: 'lease',
                        vin: '',
                        mileage: '',
                        exteriorColor: '',
                        accidentHistory: 'No Accidents',
                        financialStatus: 'Finance / Loan',
                    });
                }, 3000);
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }
    };

    const inputStyles =
        'w-full bg-theme-bg border border-theme-border rounded-2xl px-6 py-4 text-sm text-theme-fg focus:border-theme-accent outline-none transition-colors placeholder:text-theme-fg-subtle/60';
    const labelStyles =
        'text-[10px] font-bold uppercase tracking-widest text-theme-fg-muted mb-2 block pl-1';
    const selectStyles =
        'w-full bg-theme-bg border border-theme-border rounded-2xl px-6 py-4 text-sm text-theme-fg focus:border-theme-accent outline-none transition-colors appearance-none cursor-pointer';

    return (
        <section
            className="py-36 bg-theme-bg relative overflow-hidden scroll-mt-24"
            id="contact"
        >
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
                    <div>
                        <h2 className="text-5xl md:text-8xl font-bold tracking-[-0.04em] leading-[0.95] mb-8 text-theme-fg">
                            {t.contact.headingLine1} <br />{' '}
                            {t.contact.headingLine2}
                        </h2>
                        <p className="text-xl text-theme-fg-muted max-w-md leading-relaxed mb-12">
                            {t.contact.description}
                        </p>

                        <div className="flex flex-col gap-8">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-theme-surface border border-theme-border flex items-center justify-center text-theme-fg">
                                    <BadgeDollarSign className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-theme-fg-subtle">
                                        {t.contact.bestRatesLabel}
                                    </p>
                                    <p className="text-lg font-semibold text-theme-accent">
                                        {t.contact.bestRatesValue}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-theme-surface border border-theme-border flex items-center justify-center text-theme-fg">
                                    <Car className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-theme-fg-subtle">
                                        {t.contact.deliveryLabel}
                                    </p>
                                    <p className="text-lg font-semibold text-theme-accent">
                                        {t.contact.deliveryValue}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* KakaoTalk QR Card */}
                        <div className="mt-12 p-6 rounded-[28px] bg-theme-surface border border-theme-border max-w-md flex flex-col sm:flex-row items-center gap-6">
                            <button
                                type="button"
                                onClick={() => setIsKakaoQrOpen(true)}
                                aria-label={t.contact.kakaoQrTitle}
                                className="w-32 h-32 p-2.5 bg-white rounded-2xl border border-theme-border shadow-xs shrink-0 hover:border-theme-accent transition-colors cursor-pointer"
                            >
                                <img
                                    src={KAKAO_QR_IMAGE}
                                    alt={t.contact.kakaoQrTitle}
                                    className="w-full h-full object-contain rounded-lg"
                                />
                            </button>
                            <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-2">
                                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-theme-accent">
                                    {t.contact.kakaoQrBadge}
                                </span>
                                <h3 className="text-lg font-bold text-theme-fg">
                                    {t.contact.kakaoQrTitle}
                                </h3>
                                <p className="text-xs font-semibold text-theme-fg-muted">
                                    {t.contact.kakaoQrIdLabel}
                                </p>
                                <a
                                    href={KAKAO_OPEN_CHAT_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-1 inline-flex items-center gap-1.5 bg-[#FEE500] hover:bg-[#F5DC00] text-[#191919] px-4 py-2 rounded-xl font-bold text-xs transition-all active:scale-95 shadow-xs"
                                >
                                    <span>{t.contact.kakaoQrOpenLink}</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="bg-theme-surface border border-theme-border rounded-[40px] p-8 md:p-12 relative overflow-hidden shadow-sm">
                        {status === 'success' ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center justify-center py-20 text-center space-y-4"
                            >
                                <div className="w-20 h-20 bg-theme-accent-soft rounded-full flex items-center justify-center text-theme-accent">
                                    <CheckCircle2 size={40} />
                                </div>
                                <h3 className="text-2xl font-bold text-theme-fg">
                                    {t.contact.requestSentTitle}
                                </h3>
                                <p className="text-theme-fg-muted">
                                    {t.contact.requestSentBody}
                                </p>
                            </motion.div>
                        ) : (
                            <div className="space-y-10">
                                <div className="flex gap-2 p-1.5 bg-theme-surface-muted rounded-[24px] border border-theme-border">
                                    <button
                                        type="button"
                                        onClick={() => setActiveTab('new_car')}
                                        className={cn(
                                            'flex-1 flex items-center justify-center gap-3 py-4 rounded-[20px] text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer',
                                            activeTab === 'new_car'
                                                ? 'bg-theme-primary text-theme-primary-fg shadow-md'
                                                : 'text-theme-fg-muted hover:text-theme-fg',
                                        )}
                                    >
                                        <Car size={16} />
                                        {t.contact.tabNewCar}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setActiveTab('sell_car')}
                                        className={cn(
                                            'flex-1 flex items-center justify-center gap-3 py-4 rounded-[20px] text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer',
                                            activeTab === 'sell_car'
                                                ? 'bg-theme-primary text-theme-primary-fg shadow-md'
                                                : 'text-theme-fg-muted hover:text-theme-fg',
                                        )}
                                    >
                                        <BadgeDollarSign size={16} />
                                        {t.contact.tabSellCar}
                                    </button>
                                </div>

                                <form
                                    onSubmit={handleSubmit}
                                    className="space-y-6"
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className={labelStyles}>
                                                {t.contact.fullName}
                                            </label>
                                            <input
                                                required
                                                type="text"
                                                value={formData.name}
                                                onChange={(e) =>
                                                    setFormData({
                                                        ...formData,
                                                        name: e.target.value,
                                                    })
                                                }
                                                className={inputStyles}
                                                placeholder={
                                                    t.contact.fullNamePlaceholder
                                                }
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className={labelStyles}>
                                                {t.contact.phoneNumber}
                                            </label>
                                            <input
                                                required
                                                type="tel"
                                                value={formData.phone}
                                                onChange={(e) =>
                                                    setFormData({
                                                        ...formData,
                                                        phone: e.target.value,
                                                    })
                                                }
                                                className={inputStyles}
                                                placeholder={
                                                    t.contact.phonePlaceholder
                                                }
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className={labelStyles}>
                                            {t.contact.emailAddress}
                                        </label>
                                        <input
                                            required
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    email: e.target.value,
                                                })
                                            }
                                            className={inputStyles}
                                            placeholder={
                                                t.contact.emailPlaceholder
                                            }
                                        />
                                    </div>

                                    {activeTab === 'new_car' && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="space-y-6"
                                        >
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div className="space-y-2">
                                                    <label
                                                        className={labelStyles}
                                                    >
                                                        {t.contact.make}
                                                    </label>
                                                    <input
                                                        required
                                                        value={formData.make}
                                                        onChange={(e) =>
                                                            setFormData({
                                                                ...formData,
                                                                make: e.target
                                                                    .value,
                                                            })
                                                        }
                                                        className={inputStyles}
                                                        placeholder={
                                                            t.contact
                                                                .makePlaceholder
                                                        }
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label
                                                        className={labelStyles}
                                                    >
                                                        {t.contact.model}
                                                    </label>
                                                    <input
                                                        required
                                                        value={formData.model}
                                                        onChange={(e) =>
                                                            setFormData({
                                                                ...formData,
                                                                model: e.target
                                                                    .value,
                                                            })
                                                        }
                                                        className={inputStyles}
                                                        placeholder={
                                                            t.contact
                                                                .modelPlaceholder
                                                        }
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className={labelStyles}>
                                                    {t.contact.purchaseType}
                                                </label>
                                                <select
                                                    value={
                                                        formData.purchaseType
                                                    }
                                                    onChange={(e) =>
                                                        setFormData({
                                                            ...formData,
                                                            purchaseType:
                                                                e.target.value,
                                                        })
                                                    }
                                                    className={selectStyles}
                                                >
                                                    <option value="lease">
                                                        {
                                                            t.contact
                                                                .purchaseTypes
                                                                .lease
                                                        }
                                                    </option>
                                                    <option value="finance">
                                                        {
                                                            t.contact
                                                                .purchaseTypes
                                                                .finance
                                                        }
                                                    </option>
                                                    <option value="cash">
                                                        {
                                                            t.contact
                                                                .purchaseTypes
                                                                .cash
                                                        }
                                                    </option>
                                                </select>
                                            </div>
                                        </motion.div>
                                    )}

                                    {activeTab === 'sell_car' && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="space-y-6"
                                        >
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div className="space-y-2">
                                                    <label
                                                        className={labelStyles}
                                                    >
                                                        {t.contact.vin}
                                                    </label>
                                                    <input
                                                        required
                                                        value={formData.vin}
                                                        onChange={(e) =>
                                                            setFormData({
                                                                ...formData,
                                                                vin: e.target
                                                                    .value,
                                                            })
                                                        }
                                                        className={inputStyles}
                                                        placeholder={
                                                            t.contact
                                                                .vinPlaceholder
                                                        }
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label
                                                        className={labelStyles}
                                                    >
                                                        {t.contact.mileage}
                                                    </label>
                                                    <input
                                                        required
                                                        type="number"
                                                        value={formData.mileage}
                                                        onChange={(e) =>
                                                            setFormData({
                                                                ...formData,
                                                                mileage:
                                                                    e.target
                                                                        .value,
                                                            })
                                                        }
                                                        className={inputStyles}
                                                        placeholder={
                                                            t.contact
                                                                .mileagePlaceholder
                                                        }
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-4">
                                                <label className={labelStyles}>
                                                    {t.contact.exteriorColor}
                                                </label>
                                                <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                                                    {COLORS.map((color) => (
                                                        <label
                                                            key={color.name}
                                                            className="group cursor-pointer flex flex-col items-center gap-2"
                                                        >
                                                            <input
                                                                type="radio"
                                                                name="exteriorColorSection"
                                                                required
                                                                value={
                                                                    color.name
                                                                }
                                                                checked={
                                                                    formData.exteriorColor ===
                                                                    color.name
                                                                }
                                                                onChange={(e) =>
                                                                    setFormData(
                                                                        {
                                                                            ...formData,
                                                                            exteriorColor:
                                                                                e
                                                                                    .target
                                                                                    .value,
                                                                        },
                                                                    )
                                                                }
                                                                className="sr-only peer"
                                                            />
                                                            <div
                                                                className={cn(
                                                                    'w-10 h-10 rounded-full border-2 border-theme-border transition-all peer-checked:border-theme-accent peer-checked:scale-110 shadow-xs',
                                                                    color.name ===
                                                                        'Other'
                                                                        ? 'bg-gradient-to-tr from-zinc-200 via-zinc-400 to-zinc-200'
                                                                        : '',
                                                                )}
                                                                style={{
                                                                    backgroundColor:
                                                                        color.hex,
                                                                }}
                                                            />
                                                            <span className="text-[9px] font-bold uppercase tracking-wider text-theme-fg-subtle group-hover:text-theme-fg transition-colors text-center">
                                                                {
                                                                    t.contact
                                                                        .colors[
                                                                        color
                                                                            .name
                                                                    ]
                                                                }
                                                            </span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div className="space-y-2">
                                                    <label
                                                        className={labelStyles}
                                                    >
                                                        {
                                                            t.contact
                                                                .accidentHistory
                                                        }
                                                    </label>
                                                    <select
                                                        value={
                                                            formData.accidentHistory
                                                        }
                                                        onChange={(e) =>
                                                            setFormData({
                                                                ...formData,
                                                                accidentHistory:
                                                                    e.target
                                                                        .value,
                                                            })
                                                        }
                                                        className={selectStyles}
                                                    >
                                                        <option value="No Accidents">
                                                            {
                                                                t.contact
                                                                    .accidentOptions[
                                                                    'No Accidents'
                                                                ]
                                                            }
                                                        </option>
                                                        <option value="1 Incident">
                                                            {
                                                                t.contact
                                                                    .accidentOptions[
                                                                    '1 Incident'
                                                                ]
                                                            }
                                                        </option>
                                                        <option value="2+ Incidents">
                                                            {
                                                                t.contact
                                                                    .accidentOptions[
                                                                    '2+ Incidents'
                                                                ]
                                                            }
                                                        </option>
                                                    </select>
                                                </div>
                                                <div className="space-y-2">
                                                    <label
                                                        className={labelStyles}
                                                    >
                                                        {
                                                            t.contact
                                                                .financialStatus
                                                        }
                                                    </label>
                                                    <select
                                                        value={
                                                            formData.financialStatus
                                                        }
                                                        onChange={(e) =>
                                                            setFormData({
                                                                ...formData,
                                                                financialStatus:
                                                                    e.target
                                                                        .value,
                                                            })
                                                        }
                                                        className={selectStyles}
                                                    >
                                                        <option value="Finance / Loan">
                                                            {
                                                                t.contact
                                                                    .financialOptions[
                                                                    'Finance / Loan'
                                                                ]
                                                            }
                                                        </option>
                                                        <option value="Active Lease">
                                                            {
                                                                t.contact
                                                                    .financialOptions[
                                                                    'Active Lease'
                                                                ]
                                                            }
                                                        </option>
                                                        <option value="Paid In Full">
                                                            {
                                                                t.contact
                                                                    .financialOptions[
                                                                    'Paid In Full'
                                                                ]
                                                            }
                                                        </option>
                                                    </select>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}

                                    <div className="space-y-2">
                                        <label className={labelStyles}>
                                            {t.contact.messageNotes}
                                        </label>
                                        <textarea
                                            rows={3}
                                            value={formData.message}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    message: e.target.value,
                                                })
                                            }
                                            className={cn(
                                                inputStyles,
                                                'resize-none',
                                            )}
                                            placeholder={
                                                t.contact.messagePlaceholder
                                            }
                                        />
                                    </div>

                                    <div className="p-6 rounded-2xl bg-theme-bg border border-theme-border flex gap-4 items-start">
                                        <Info
                                            size={20}
                                            className="text-theme-accent shrink-0"
                                        />
                                        <p className="text-[10px] text-theme-fg-muted leading-relaxed uppercase font-bold tracking-wider">
                                            {t.contact.consentSection}
                                        </p>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={status === 'loading'}
                                        className="w-full bg-theme-accent hover:bg-theme-accent-hover text-theme-accent-fg py-5 rounded-[20px] font-bold uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3 transition-all disabled:opacity-50 shadow-lg mt-8 cursor-pointer"
                                    >
                                        {status === 'loading' ? (
                                            <>
                                                <Loader2
                                                    size={18}
                                                    className="animate-spin"
                                                />
                                                {t.contact.processing}
                                            </>
                                        ) : (
                                            <>
                                                {t.contact.sendRequest}
                                                <Send size={16} />
                                            </>
                                        )}
                                    </button>
                                    {status === 'error' && (
                                        <p className="text-center text-xs text-theme-danger font-bold uppercase tracking-widest">
                                            {t.contact.errorMessage}
                                        </p>
                                    )}
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Decorative background element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-theme-accent-soft rounded-full blur-[120px] -z-10" />

            <KakaoQrModal
                isOpen={isKakaoQrOpen}
                onClose={() => setIsKakaoQrOpen(false)}
            />
        </section>
    );
};
