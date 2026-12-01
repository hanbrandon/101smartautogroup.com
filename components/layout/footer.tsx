'use client';

import { Sparkles } from 'lucide-react';
import { FaInstagram, FaThreads, FaXTwitter, FaFacebook } from "react-icons/fa6";
import { useI18n } from '@/components/providers/i18n-provider';
import { stripLocalePrefix } from '@/lib/i18n/config';

interface FooterProps {
    currentTime: string;
    onContactClick?: () => void;
}

export const Footer = ({ currentTime, onContactClick }: FooterProps) => {
    const { t, localizePath } = useI18n();
    const managerName = process.env.NEXT_PUBLIC_MANAGER_NAME;
    const managerTitle = process.env.NEXT_PUBLIC_MANAGER_TITLE;
    const phone = process.env.NEXT_PUBLIC_PHONE;
    const officePhone = process.env.NEXT_PUBLIC_OFFICE_PHONE;
    const email = process.env.NEXT_PUBLIC_EMAIL;
    const phoneHref = phone?.replace(/[^\d+]/g, '');
    const officePhoneHref = officePhone?.replace(/[^\d+]/g, '');

    const handleHashLink = (
        e: React.MouseEvent<HTMLAnchorElement>,
        hash: string,
    ) => {
        const isHomePage = stripLocalePrefix(window.location.pathname) === '/';
        if (isHomePage) {
            e.preventDefault();
            window.location.hash = hash;
        }
    };

    return (
        <footer className="relative pt-32 pb-0 overflow-hidden bg-theme-bg text-theme-fg border-t border-theme-border flex flex-col items-center">
            <div className="mx-auto px-6 w-full max-w-7xl relative z-20 mb-20">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-12 lg:gap-20">
                    <div className="md:col-span-2 flex flex-col gap-8">
                        <h3 className="text-2xl font-bold tracking-tight max-w-xs text-theme-fg">
                            <span className="text-theme-accent">
                                {t.footer.sloganHighlight}
                            </span>{' '}
                            <br />
                            {t.footer.sloganRest}
                        </h3>
                        <a
                            href={phoneHref ? `tel:${phoneHref}` : undefined}
                            className="flex items-center gap-[12px] bg-theme-primary hover:bg-theme-accent text-theme-primary-fg hover:text-theme-accent-fg px-10 py-4 rounded-[20px] font-bold text-[18px] tracking-[-0.03em] leading-[1.1] active:scale-95 transition-all shadow-md group w-fit cursor-pointer"
                        >
                            <Sparkles className="w-4 h-4 transition-transform group-hover:rotate-12" />
                            {t.footer.getInTouch}
                        </a>
                    </div>

                    <div className="flex flex-col gap-4">
                        <span className="text-sm font-medium text-theme-fg-subtle">
                            {t.footer.explore}
                        </span>
                        <div className="flex flex-col gap-2 text-lg text-theme-fg-muted">
                            <a
                                href={localizePath('/#hero')}
                                onClick={(e) => handleHashLink(e, '#hero')}
                                className="hover:text-theme-accent transition-colors"
                            >
                                {t.nav.home}
                            </a>
                            <a
                                href={localizePath('/#gallery')}
                                onClick={(e) => handleHashLink(e, '#gallery')}
                                className="hover:text-theme-accent transition-colors"
                            >
                                {t.nav.gallery}
                            </a>
                            <a
                                href={localizePath('/#process')}
                                onClick={(e) => handleHashLink(e, '#process')}
                                className="hover:text-theme-accent transition-colors"
                            >
                                {t.nav.process}
                            </a>
                            <a
                                href={localizePath('/#services')}
                                onClick={(e) => handleHashLink(e, '#services')}
                                className="hover:text-theme-accent transition-colors"
                            >
                                {t.nav.services}
                            </a>
                            <a
                                href={localizePath('/#faq')}
                                onClick={(e) => handleHashLink(e, '#faq')}
                                className="hover:text-theme-accent transition-colors"
                            >
                                {t.nav.faq}
                            </a>
                            <a
                                href={localizePath('/#contact')}
                                onClick={(e) => handleHashLink(e, '#contact')}
                                className="hover:text-theme-accent transition-colors"
                            >
                                {t.nav.contactUs}
                            </a>
                            <a
                                href={localizePath('/credit-application')}
                                className="hover:text-theme-accent transition-colors"
                            >
                                {t.nav.creditApplication}
                            </a>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        <span className="text-sm font-medium text-theme-fg-subtle">
                            {t.footer.policies}
                        </span>
                        <div className="flex flex-col gap-2 text-lg text-theme-fg-muted">
                            <a
                                href={localizePath('/terms')}
                                className="hover:text-theme-accent transition-colors"
                            >
                                {t.footer.terms}
                            </a>
                            <a
                                href={localizePath('/privacy')}
                                className="hover:text-theme-accent transition-colors"
                            >
                                {t.footer.privacy}
                            </a>
                            <a
                                href={localizePath('/do-not-sell')}
                                className="hover:text-theme-accent transition-colors"
                            >
                                {t.footer.doNotSell}
                            </a>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        <span className="text-sm font-medium text-theme-fg-subtle">
                            {t.footer.contact}
                        </span>
                        <div className="flex flex-col gap-6 text-base text-theme-fg-muted">
                            <div className="flex flex-col gap-1">
                                {(managerName || managerTitle) && (
                                    <span className="text-theme-fg font-semibold">
                                        {[
                                            managerName,
                                            managerTitle && `(${managerTitle})`,
                                        ]
                                            .filter(Boolean)
                                            .join(' ')}
                                    </span>
                                )}
                                {phone && (
                                    <a
                                        href={
                                            phoneHref
                                                ? `tel:${phoneHref}`
                                                : undefined
                                        }
                                        className="hover:text-theme-accent transition-colors"
                                    >
                                        P: {phone}
                                    </a>
                                )}
                                {officePhone && (
                                    <a
                                        href={
                                            officePhoneHref
                                                ? `tel:${officePhoneHref}`
                                                : undefined
                                        }
                                        className="hover:text-theme-accent transition-colors"
                                    >
                                        O: {officePhone}
                                    </a>
                                )}
                                {email && (
                                    <a
                                        href={`mailto:${email}`}
                                        className="hover:text-theme-accent transition-colors"
                                    >
                                        {email}
                                    </a>
                                )}
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-xs font-medium text-theme-fg-subtle">
                                    {t.footer.office}
                                </span>
                                <span className="leading-relaxed text-base">
                                    936 Crenshaw Blvd. #303 <br />
                                    Los Angeles, CA 90019
                                </span>
                            </div>
                            <div className="flex items-center gap-3 pt-4">
                                <a
                                    href="https://www.facebook.com/kim.jake.315/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2.5 bg-theme-surface hover:bg-theme-accent rounded-full border border-theme-border transition-colors text-theme-fg-muted hover:text-theme-accent-fg hover:border-theme-accent"
                                >
                                    <FaFacebook size={14} />
                                </a>
                                <a
                                    href="https://www.instagram.com/goldenkeyautogroup/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2.5 bg-theme-surface hover:bg-theme-accent rounded-full border border-theme-border transition-colors text-theme-fg-muted hover:text-theme-accent-fg hover:border-theme-accent"
                                >
                                    <FaInstagram size={14} />
                                </a>
                                <a
                                    href="https://www.threads.net/@goldenkeyautogroup"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2.5 bg-theme-surface hover:bg-theme-accent rounded-full border border-theme-border transition-colors text-theme-fg-muted hover:text-theme-accent-fg hover:border-theme-accent"
                                >
                                    <FaThreads size={14} />
                                </a>
                                <a
                                    href="https://x.com/goldenkeyauto"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2.5 bg-theme-surface hover:bg-theme-accent rounded-full border border-theme-border transition-colors text-theme-fg-muted hover:text-theme-accent-fg hover:border-theme-accent"
                                >
                                    <FaXTwitter size={14} />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mt-28 pt-8 border-t border-theme-border text-[9px] font-bold text-theme-fg-subtle uppercase tracking-widest">
                    <div>
                        2026{' '}
                        <span className="text-theme-accent">
                            101 AUTO GROUP
                        </span>
                        . {t.footer.rights}
                    </div>
                    <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-start md:items-center">
                        <a
                            href="https://gawoori.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-theme-fg transition-colors"
                        >
                            {t.footer.developedBy}
                        </a>
                    </div>
                </div>
            </div>

            <div className="relative w-full pointer-events-none mb-[-4vw] flex justify-center items-end">
                <div className="absolute inset-0 z-10 bg-gradient-to-b from-theme-bg via-theme-bg/75 to-transparent h-1/2" />
                <div
                    className="w-full"
                    style={{
                        aspectRatio: '3.29298',
                        background:
                            'linear-gradient(to top, color-mix(in srgb, var(--theme-accent) 45%, transparent) 0%, color-mix(in srgb, var(--theme-accent) 6%, transparent) 100%)',
                        WebkitMaskImage: `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 365"><text x="50%" y="88%" text-anchor="middle" font-family="Switzer,Inter,sans-serif" font-weight="900" font-size="300" letter-spacing="0em" fill="white">MOTOR</text></svg>')}")`,
                        WebkitMaskSize: 'cover',
                        WebkitMaskPosition: 'center',
                        WebkitMaskRepeat: 'no-repeat',
                        maskImage: `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 365"><text x="50%" y="88%" text-anchor="middle" font-family="Switzer,Inter,sans-serif" font-weight="900" font-size="300" letter-spacing="0em" fill="white">MOTOR</text></svg>')}")`,
                        maskSize: 'cover',
                        maskPosition: 'center',
                        maskRepeat: 'no-repeat',
                    }}
                />
            </div>
        </footer>
    );
};
