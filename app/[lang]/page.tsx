"use client";

import { useState, useEffect } from "react";
import { useCurrentTime } from "@/hooks/use-current-time";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { ValueProposition } from "@/components/sections/value-proposition";
import { FeaturedCard } from "@/components/sections/featured-card";
import { InstagramGallery } from "@/components/sections/instagram-gallery";
import { Partner } from "@/components/sections/partner";
import { Services } from "@/components/sections/services";
import { Process } from "@/components/sections/process";
import { FAQ } from "@/components/sections/faq";
import { ContactSection } from "@/components/sections/contact-section";
import { ContactDrawer } from "@/components/ui/contact-drawer";
import { faqSchema, jsonLdScript, serviceSchema } from "@/lib/seo";

export default function Home() {
  const time = useCurrentTime();
  const [mounted, setMounted] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    setMounted(true);

    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const id = hash.replace("#", "");
        if (id === "hero") {
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          });
        } else {
          const element = document.getElementById(id);
          if (element) {
            const top = element.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({
              top: top - 40,
              behavior: "smooth",
            });
          }
        }
      }
    };

    window.addEventListener("hashchange", handleHashChange);

    if (window.location.hash) {
      setTimeout(handleHashChange, 800);
    }

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const openContact = () => setIsContactOpen(true);
  const closeContact = () => setIsContactOpen(false);

  const currentTime = mounted ? time : "";

  return (
    <div className="min-h-screen bg-theme-bg text-theme-fg selection:bg-theme-accent selection:text-theme-accent-fg font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(serviceSchema)}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(faqSchema)}
      />
      <Navbar currentTime={currentTime} onContactClick={openContact} />

      <main>
        <Hero />

        <div className="relative z-10 bg-theme-bg shadow-[0_-40px_80px_rgba(0,0,0,0.06)]">
          <ValueProposition />
          <FeaturedCard />
          <InstagramGallery />
          <Partner />
          <Services />
          <Process onContactClick={openContact} />
          <FAQ />
          <ContactSection />
        </div>
      </main>

      <Footer currentTime={currentTime} onContactClick={openContact} />

      <ContactDrawer isOpen={isContactOpen} onClose={closeContact} />
    </div>
  );
}
