import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import type { Locale, TranslationContent } from '../types';

interface FooterSectionProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  copy: TranslationContent;
  onStartConversation: () => void;
  reducedMotion: boolean;
}

const FOOTER_LOCALES: readonly Locale[] = ['ARA', 'ENG', 'FRA'];

export function FooterSection({
  locale,
  onLocaleChange,
  copy,
  onStartConversation,
  reducedMotion,
}: FooterSectionProps) {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !footerRef.current) return;
      const root = footerRef.current;

      const heads = root.querySelectorAll<HTMLElement>('[data-footer-reveal]');
      const wordmark = root.querySelector<HTMLElement>('[data-footer-wordmark]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 88%',
          once: true,
        },
      });

      if (heads.length > 0) {
        tl.from(heads, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      if (wordmark) {
        tl.from(
          wordmark,
          {
            yPercent: 28,
            opacity: 0,
            duration: 0.8,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        );
      }

      ScrollTrigger.refresh();
    },
    { scope: footerRef, dependencies: [reducedMotion] }
  );

  return (
    <footer
      ref={footerRef}
      aria-labelledby="footer-heading"
      className="w-full pt-[64px] sm:pt-[84px] lg:pt-[96px] pb-[22px] sm:pb-[26px] px-[12px] sm:px-[16px] lg:px-[20px] text-ink overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #eae6dc 0%, #eae6dc 30%, #f1d9ea 54%, #f99ff6 78%, #ff77f8 100%)',
      }}
    >
      {/* Top 2-column call-to-action row */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-y-8 lg:gap-x-12 items-start">
        <div className="flex flex-col items-start">
          <p
            data-footer-reveal
            className="m-0 font-serif font-normal text-ink tracking-[-0.02em] leading-[1.08]"
            style={{ fontSize: 'clamp(1.2rem, 1.75vw, 1.65rem)' }}
          >
            {copy.footer.eyebrow}
          </p>

          <h2
            id="footer-heading"
            data-footer-reveal
            className="m-0 mt-[6px] font-sans font-semibold text-ink tracking-[-0.042em] leading-[0.95]"
            style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.8rem)' }}
          >
            <span className="block">{copy.footer.headlineLine1}</span>
            <span className="block">{copy.footer.headlineLine2}</span>
          </h2>
        </div>

        <div className="flex flex-col items-start lg:pt-[18px] max-w-[540px]">
          <p
            data-footer-reveal
            className="m-0 font-serif font-normal text-ink tracking-[-0.015em] leading-[1.22]"
            style={{ fontSize: 'clamp(1.15rem, 1.85vw, 1.68rem)' }}
          >
            {copy.footer.body}
          </p>

          <div data-footer-reveal className="mt-[18px] sm:mt-[22px] flex flex-wrap items-center gap-[10px]">
            <button
              type="button"
              onClick={onStartConversation}
              className="h-[34px] px-[14px] rounded-[3px] bg-ink text-[#f3f0e8] border border-ink text-[12px] sm:text-[12.5px] font-medium tracking-[-0.01em] hover:bg-transparent hover:text-ink transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {copy.footer.primaryCta}
            </button>
          </div>
        </div>
      </div>

      {/* Giant edge-to-edge display wordmark */}
      <div className="w-full mt-[46px] sm:mt-[64px] lg:mt-[72px] mb-[26px] sm:mb-[34px] overflow-hidden select-none">
        <div
          data-footer-wordmark
          dir="ltr"
          className="w-full font-sans font-extrabold text-ink whitespace-nowrap text-center leading-[0.84]"
          style={{
            fontSize: 'clamp(2.55rem, 13.8vw, 18.5rem)',
            letterSpacing: '-0.055em',
          }}
        >
          {copy.footer.wordmark}
        </div>
      </div>

      {/* Bottom metadata strip — no Instagram or LinkedIn */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.1fr_0.95fr_1fr_auto] gap-y-4 gap-x-6 items-center text-[11.5px] sm:text-[12px] leading-[1.35]">
        {/* Tagline */}
        <p className="m-0 font-sans font-medium text-ink">{copy.footer.studioTagline}</p>

        {/* Languages: ARA / ENG / FRA */}
        <div
          role="group"
          aria-label="Language switcher"
          dir="ltr"
          className="flex items-center gap-[4px] justify-start sm:justify-end lg:justify-start"
        >
          {FOOTER_LOCALES.map((code) => {
            const active = code === locale;
            return (
              <button
                key={code}
                type="button"
                onClick={() => onLocaleChange(code)}
                aria-pressed={active}
                className={`h-[27px] px-[10px] rounded-full border border-ink text-[10.5px] font-bold tracking-[0.02em] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                  active
                    ? 'bg-ink text-[#ff95fa]'
                    : 'bg-transparent text-ink hover:bg-ink hover:text-[#ff95fa]'
                }`}
              >
                {code}
              </button>
            );
          })}
        </div>

        {/* Direct mail only */}
        <div className="flex items-center gap-[6px] font-sans font-medium text-ink">
          <span>{copy.footer.mailLabel}</span>
          <span aria-hidden="true">→</span>
          <a
            href={`mailto:${copy.footer.email}`}
            dir="ltr"
            className="underline underline-offset-2 decoration-ink/80 hover:decoration-2 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink rounded-[2px]"
          >
            {copy.footer.email}
          </a>
        </div>

        {/* Copyright */}
        <p className="m-0 font-sans font-medium text-ink sm:text-end whitespace-nowrap">
          {copy.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
