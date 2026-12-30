import { useEffect, useRef, useState } from 'react';
import { InfoModal } from './components/InfoModal';
import { StickyHeader } from './components/StickyHeader';
import { useReducedMotion } from './hooks/useReducedMotion';
import { gsap, useGSAP } from './lib/gsap';
import { TRANSLATIONS } from './lib/translations';
import { HeroSection } from './sections/HeroSection';
import { SelectedWorkSection } from './sections/SelectedWorkSection';
import { WhatWeDoSection } from './sections/WhatWeDoSection';
import { HowWeWorkSection } from './sections/HowWeWorkSection';
import { AboutSection } from './sections/AboutSection';
import { PricingSection } from './sections/PericeList';
import { FaqSection } from './sections/FaqSection';
import { ContactSection } from './sections/ContactSection';
import { FooterSection } from './sections/FooterSection';
import type { Locale, MenuActionKey, NavSectionKey } from './types';

const LANG_MAP = {
  ENG: 'en',
  FRA: 'fr',
  ARA: 'ar',
} as const satisfies Record<Locale, string>;

export default function App() {
  const [locale, setLocale] = useState<Locale>('ENG');
  const [activeModal, setActiveModal] = useState<NavSectionKey | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const copy = TRANSLATIONS[locale];

  useEffect(() => {
    document.documentElement.lang = LANG_MAP[locale];
    document.documentElement.dir = locale === 'ARA' ? 'rtl' : 'ltr';
  }, [locale]);

  const handleNavigate = (section: MenuActionKey) => {
    const target = document.getElementById(section);
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  useGSAP(
    () => {
      if (reducedMotion) return;

      const heroItems = rootRef.current?.querySelectorAll<HTMLElement>('[data-hero-reveal]');
      const workItems = rootRef.current?.querySelectorAll<HTMLElement>('[data-work-reveal]');
      const mediaGrid = rootRef.current?.querySelector<HTMLElement>('[data-work-media]');

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (heroItems && heroItems.length > 0) {
        tl.from(heroItems, {
          y: 16,
          opacity: 0,
          duration: 0.6,
          stagger: 0.06,
          clearProps: 'transform,opacity',
        });
      }

      if (workItems && workItems.length > 0) {
        tl.from(
          workItems,
          {
            y: 14,
            opacity: 0,
            duration: 0.5,
            stagger: 0.05,
            clearProps: 'transform,opacity',
          },
          '-=0.32'
        );
      }

      if (mediaGrid) {
        tl.from(
          mediaGrid.children,
          {
            y: 18,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          '-=0.28'
        );
      }
    },
    { scope: rootRef, dependencies: [reducedMotion] }
  );

  return (
    <div
      id="top"
      ref={rootRef}
      className="min-h-screen w-full bg-bone text-ink flex flex-col justify-between overflow-x-clip"
    >
      <StickyHeader
        locale={locale}
        onLocaleChange={setLocale}
        menuLabels={copy.menuLabels}
        onNavigate={handleNavigate}
        reducedMotion={reducedMotion}
      />

      <div className="min-h-screen w-full flex flex-col justify-between">
        <HeroSection
          locale={locale}
          onLocaleChange={setLocale}
          copy={copy}
          onNavigate={handleNavigate}
          reducedMotion={reducedMotion}
        />

        <main className="w-full mt-auto">
          <SelectedWorkSection
            copy={copy}
            onOpenProject={setActiveModal}
            reducedMotion={reducedMotion}
          />
          <WhatWeDoSection copy={copy} reducedMotion={reducedMotion} />
          <HowWeWorkSection copy={copy} reducedMotion={reducedMotion} />
          <AboutSection copy={copy} onContact={handleNavigate} reducedMotion={reducedMotion} />
          <PricingSection
            lang={LANG_MAP[locale]}
            onContact={handleNavigate}
            reducedMotion={reducedMotion}
          />
          <FaqSection copy={copy} onContact={handleNavigate} reducedMotion={reducedMotion} />
          <ContactSection copy={copy} reducedMotion={reducedMotion} />
        </main>
        <FooterSection
          locale={locale}
          onLocaleChange={setLocale}
          copy={copy}
          onStartConversation={() => handleNavigate('contact')}
          reducedMotion={reducedMotion}
        />
      </div>

      <InfoModal
        section={activeModal}
        content={copy.overlayContent}
        onClose={() => setActiveModal(null)}
        reducedMotion={reducedMotion}
      />
    </div>
  );
}