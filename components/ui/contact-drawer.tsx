'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    X,
    Send,
    Loader2,
    CheckCircle2,
    Car,
    BadgeDollarSign,
    Info,
    Phone,
    Mail,
    MessageSquare,
    MapPin,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useI18n } from '@/components/providers/i18n-provider';

interface ContactDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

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

export const ContactDrawer = ({ isOpen, onClose }: ContactDrawerProps) => {
    const { t } = useI18n();
    const [activeTab, setActiveTab] = useState<'new_car' | 'sell_car'>(
        'new_car',
    );
    const [status, setStatus] = useState<
        'idle' | 'loading' | 'success' | 'error'
    >('idle');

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
                    onClose();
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
                }, 2000);
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }
    };

    const inputStyles =
        'w-full bg-theme-surface border border-theme-border rounded-2xl px-6 py-4 text-sm text-theme-fg focus:border-theme-accent outline-none transition-colors placeholder:text-theme-fg-subtle/60';
    const labelStyles =
        'text-[10px] font-bold uppercase tracking-widest text-theme-fg-muted mb-2 block pl-1';
    const selectStyles =
        'w-full bg-theme-surface border border-theme-border rounded-2xl px-6 py-4 text-sm text-theme-fg focus:border-theme-accent outline-none transition-colors appearance-none cursor-pointer';

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[300]"
                    />
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{
                            type: 'spring',
                            damping: 25,
                            stiffness: 200,
                        }}
                        className="fixed right-0 top-0 bottom-0 w-full max-w-xl bg-theme-surface-elevated border-l border-theme-border z-[301] shadow-2xl flex flex-col text-theme-fg"
                    >
                        <div className="p-8 border-b border-theme-border flex justify-between items-center">
                            <h2 className="text-2xl font-bold tracking-tighter italic text-theme-fg">
                                {t.contact.drawerTitle}
                            </h2>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-theme-surface-muted rounded-full transition-colors cursor-pointer"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                            {status === 'success' ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                    <div className="w-20 h-20 bg-theme-accent-soft rounded-full flex items-center justify-center text-theme-accent">
                                        <CheckCircle2 size={40} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-theme-fg">
                                        {t.contact.requestSentTitle}
                                    </h3>
                                    <p className="text-theme-fg-muted">
                                        {t.contact.requestSentBody}
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-8">
                                    <div className="flex gap-2 p-1.5 bg-theme-surface-muted rounded-[24px] border border-theme-border">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setActiveTab('new_car')
                                            }
                                            className={cn(
                                                'flex-1 flex flex-col items-center justify-center gap-2 py-4 rounded-[20px] text-[10px] font-bold uppercase tracking-widest transition-all border border-transparent cursor-pointer',
                                                activeTab === 'new_car'
                                                    ? 'bg-theme-primary text-theme-primary-fg shadow-md'
                                                    : 'text-theme-fg-muted hover:text-theme-fg',
                                            )}
                                        >
                                            <Car size={18} />
                                            {t.contact.tabNewCar}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setActiveTab('sell_car')
                                            }
                                            className={cn(
                                                'flex-1 flex flex-col items-center justify-center gap-2 py-4 rounded-[20px] text-[10px] font-bold uppercase tracking-widest transition-all border border-transparent cursor-pointer',
                                                activeTab === 'sell_car'
                                                    ? 'bg-theme-primary text-theme-primary-fg shadow-md'
                                                    : 'text-theme-fg-muted hover:text-theme-fg',
                                            )}
                                        >
                                            <BadgeDollarSign size={18} />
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
                                                            name: e.target
                                                                .value,
                                                        })
                                                    }
                                                    className={inputStyles}
                                                    placeholder={
                                                        t.contact
                                                            .fullNamePlaceholder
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
                                                            phone: e.target
                                                                .value,
                                                        })
                                                    }
                                                    className={inputStyles}
                                                    placeholder={
                                                        t.contact
                                                            .phonePlaceholder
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
                                                            className={
                                                                labelStyles
                                                            }
                                                        >
                                                            {t.contact.make}
                                                        </label>
                                                        <input
                                                            required
                                                            value={
                                                                formData.make
                                                            }
                                                            onChange={(e) =>
                                                                setFormData({
                                                                    ...formData,
                                                                    make: e
                                                                        .target
                                                                        .value,
                                                                })
                                                            }
                                                            className={
                                                                inputStyles
                                                            }
                                                            placeholder={
                                                                t.contact
                                                                    .makePlaceholder
                                                            }
                                                        />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label
                                                            className={
                                                                labelStyles
                                                            }
                                                        >
                                                            {t.contact.model}
                                                        </label>
                                                        <input
                                                            required
                                                            value={
                                                                formData.model
                                                            }
                                                            onChange={(e) =>
                                                                setFormData({
                                                                    ...formData,
                                                                    model: e
                                                                        .target
                                                                        .value,
                                                                })
                                                            }
                                                            className={
                                                                inputStyles
                                                            }
                                                            placeholder={
                                                                t.contact
                                                                    .modelPlaceholder
                                                            }
                                                        />
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <label
                                                        className={labelStyles}
                                                    >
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
                                                                    e.target
                                                                        .value,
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
                                                            className={
                                                                labelStyles
                                                            }
                                                        >
                                                            {t.contact.vin}
                                                        </label>
                                                        <input
                                                            required
                                                            value={formData.vin}
                                                            onChange={(e) =>
                                                                setFormData({
                                                                    ...formData,
                                                                    vin: e
                                                                        .target
                                                                        .value,
                                                                })
                                                            }
                                                            className={
                                                                inputStyles
                                                            }
                                                            placeholder={
                                                                t.contact
                                                                    .vinPlaceholderLong
                                                            }
                                                        />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label
                                                            className={
                                                                labelStyles
                                                            }
                                                        >
                                                            {t.contact.mileage}
                                                        </label>
                                                        <input
                                                            required
                                                            type="number"
                                                            value={
                                                                formData.mileage
                                                            }
                                                            onChange={(e) =>
                                                                setFormData({
                                                                    ...formData,
                                                                    mileage:
                                                                        e.target
                                                                            .value,
                                                                })
                                                            }
                                                            className={
                                                                inputStyles
                                                            }
                                                            placeholder={
                                                                t.contact
                                                                    .mileagePlaceholder
                                                            }
                                                        />
                                                    </div>
                                                </div>

                                                <div className="space-y-4">
                                                    <label
                                                        className={labelStyles}
                                                    >
                                                        {
                                                            t.contact
                                                                .exteriorColor
                                                        }
                                                    </label>
                                                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                                                        {COLORS.map((color) => (
                                                            <label
                                                                key={color.name}
                                                                className="group cursor-pointer flex flex-col items-center gap-2"
                                                            >
                                                                <input
                                                                    type="radio"
                                                                    name="exteriorColor"
                                                                    required
                                                                    value={
                                                                        color.name
                                                                    }
                                                                    checked={
                                                                        formData.exteriorColor ===
                                                                        color.name
                                                                    }
                                                                    onChange={(
                                                                        e,
                                                                    ) =>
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
                                                                        t
                                                                            .contact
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
                                                            className={
                                                                labelStyles
                                                            }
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
                                                            className={
                                                                selectStyles
                                                            }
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
                                                            className={
                                                                labelStyles
                                                            }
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
                                                            className={
                                                                selectStyles
                                                            }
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

                                        <div className="p-6 rounded-2xl bg-theme-surface border border-theme-border flex gap-4 items-start">
                                            <Info
                                                size={20}
                                                className="text-theme-accent shrink-0"
                                            />
                                            <p className="text-[10px] text-theme-fg-muted leading-relaxed uppercase font-bold tracking-wider">
                                                {t.contact.consentDrawer}
                                            </p>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={status === 'loading'}
                                            className="w-full bg-theme-accent hover:bg-theme-accent-hover disabled:opacity-50 text-theme-accent-fg py-6 rounded-[24px] font-black uppercase tracking-widest text-[11px] flex items-center justify-center gap-3 transition-all shadow-lg cursor-pointer"
                                        >
                                            {status === 'loading' ? (
                                                <Loader2
                                                    className="animate-spin"
                                                    size={20}
                                                />
                                            ) : (
                                                <>
                                                    <Send size={18} />
                                                    {t.contact.submitRequest}
                                                </>
                                            )}
                                        </button>
                                        {status === 'error' && (
                                            <p className="text-center text-xs text-theme-danger font-bold uppercase tracking-widest">
                                                {t.contact.errorMessage}
                                            </p>
                                        )}
                                    </form>

                                    <div className="pt-12 mt-12 border-t border-theme-border flex flex-col gap-10">
                                        {/* Mobile: 4 Minimal Icons in a Row */}
                                        <div className="flex md:hidden items-center justify-center gap-4">
                                            <a
                                                href={`tel:${process.env.NEXT_PUBLIC_PHONE?.replace(/\s/g, '')}`}
                                                className="w-10 h-10 flex items-center justify-center rounded-full bg-theme-surface border border-theme-border hover:bg-theme-accent hover:border-theme-accent hover:text-theme-accent-fg transition-all group"
                                            >
                                                <Phone
                                                    size={16}
                                                    className="group-hover:scale-110 transition-transform"
                                                />
                                            </a>
                                            <a
                                                href={`sms:${process.env.NEXT_PUBLIC_PHONE?.replace(/\s/g, '')}`}
                                                className="w-10 h-10 flex items-center justify-center rounded-full bg-theme-surface border border-theme-border hover:bg-theme-primary hover:text-theme-primary-fg transition-all group"
                                            >
                                                <MessageSquare
                                                    size={16}
                                                    className="group-hover:scale-110 transition-transform"
                                                />
                                            </a>
                                            <a
                                                href={`mailto:${process.env.NEXT_PUBLIC_EMAIL}`}
                                                className="w-10 h-10 flex items-center justify-center rounded-full bg-theme-surface border border-theme-border hover:bg-theme-primary hover:text-theme-primary-fg transition-all group"
                                            >
                                                <Mail
                                                    size={16}
                                                    className="group-hover:scale-110 transition-transform"
                                                />
                                            </a>
                                            <a
                                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(process.env.NEXT_PUBLIC_OFFICE_ADDRESS || '')}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-10 h-10 flex items-center justify-center rounded-full bg-theme-surface border border-theme-border hover:bg-theme-primary hover:text-theme-primary-fg transition-all group"
                                            >
                                                <MapPin
                                                    size={16}
                                                    className="group-hover:scale-110 transition-transform"
                                                />
                                            </a>
                                        </div>

                                        {/* Desktop/Tablet: Text Layout */}
                                        <div className="hidden md:grid grid-cols-2 gap-x-8 gap-y-10">
                                            <div className="space-y-4">
                                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-theme-fg-subtle">
                                                    {t.contact.phoneLabel}
                                                </span>
                                                <div className="flex flex-col gap-3">
                                                    <a
                                                        href={`tel:${process.env.NEXT_PUBLIC_PHONE?.replace(/\s/g, '')}`}
                                                        className="text-[16px] font-bold text-theme-fg hover:text-theme-accent transition-colors block"
                                                    >
                                                        {
                                                            process.env
                                                                .NEXT_PUBLIC_PHONE
                                                        }
                                                    </a>
                                                </div>
                                            </div>

                                            <div className="space-y-4">
                                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-theme-fg-subtle">
                                                    {t.contact.emailLabel}
                                                </span>
                                                <a
                                                    href={`mailto:${process.env.NEXT_PUBLIC_EMAIL}`}
                                                    className="text-[16px] font-bold text-theme-fg hover:text-theme-accent transition-colors block truncate"
                                                >
                                                    {
                                                        process.env
                                                            .NEXT_PUBLIC_EMAIL
                                                    }
                                                </a>
                                            </div>

                                            <div className="col-span-2 space-y-4">
                                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-theme-fg-subtle">
                                                    {
                                                        t.contact
                                                            .officeAddressLabel
                                                    }
                                                </span>
                                                <div className="space-y-3">
                                                    <a
                                                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(process.env.NEXT_PUBLIC_OFFICE_ADDRESS || '')}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-[16px] font-bold text-theme-fg-muted hover:text-theme-accent transition-colors leading-tight"
                                                    >
                                                        {
                                                            process.env
                                                                .NEXT_PUBLIC_OFFICE_ADDRESS
                                                        }
                                                    </a>
                                                </div>
                                            </div>
                                        </div>

                                        <p className="text-[9px] text-theme-fg-subtle font-bold uppercase tracking-[0.4em] text-center pt-8 border-t border-theme-border">
                                            <span className="text-theme-accent">
                                                101 Auto Group
                                            </span>{' '}
                                            &bull;{' '}
                                            {
                                                process.env
                                                    .NEXT_PUBLIC_MANAGER_NAME
                                            }
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
