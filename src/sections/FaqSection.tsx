import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import type { MenuActionKey, TranslationContent } from '../types';

interface FaqSectionProps {
  copy: TranslationContent;
  onContact: (section: MenuActionKey) => void;
  reducedMotion: boolean;
}

export function FaqSection({ copy, onContact, reducedMotion }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(copy.faq.items[0]?.id ?? null);
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;
      const root = sectionRef.current;

      const headLines = root.querySelectorAll<HTMLElement>('[data-faq-head]');
      const rows = root.querySelectorAll<HTMLElement>('[data-faq-row]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 84%',
          once: true,
        },
      });

      if (headLines.length > 0) {
        tl.from(headLines, {
          yPercent: 105,
          opacity: 0,
          duration: 0.68,
          stagger: 0.08,
          ease: 'power4.out',
          clearProps: 'transform,opacity',
        });
      }

      if (rows.length > 0) {
        tl.from(
          rows,
          {
            y: 18,
            opacity: 0,
            duration: 0.52,
            stagger: 0.045,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.4'
        );
      }

      ScrollTrigger.refresh();
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full px-[10px] sm:px-[14px] lg:px-[16px] pt-[36px] sm:pt-[56px] lg:pt-[76px] pb-[88px] sm:pb-[128px]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[34%_66%] gap-y-12 lg:gap-x-10 items-start">
        {/* Left editorial sticky heading */}
        <div className="lg:sticky lg:top-[84px] flex flex-col items-start">
          <div className="overflow-hidden pb-[4px]">
            <p
              data-faq-head
              className="m-0 font-serif text-ink tracking-[-0.02em] leading-[1.08]"
              style={{ fontSize: 'clamp(1.2rem, 1.75vw, 1.72rem)' }}
            >
              {copy.faq.eyebrow}
            </p>
          </div>

          <h2
            id="faq-heading"
            className="m-0 mt-[8px] font-sans font-semibold text-ink tracking-[-0.042em] leading-[0.95]"
            style={{ fontSize: 'clamp(2.1rem, 3.85vw, 3.7rem)' }}
          >
            <span className="block overflow-hidden pb-[0.04em]">
              <span data-faq-head className="block">
                {copy.faq.headlineLine1}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-faq-head className="block">
                {copy.faq.headlineLine2}
              </span>
            </span>
          </h2>

          <p
            data-faq-head
            className="m-0 mt-[18px] sm:mt-[22px] font-sans font-medium text-ink-muted leading-[1.4] tracking-[-0.01em] max-w-[330px]"
            style={{ fontSize: 'clamp(0.82rem, 0.92vw, 0.9rem)' }}
          >
            {copy.faq.lead}
          </p>

          <button
            type="button"
            data-faq-head
            onClick={() => onContact('contact')}
            className="mt-[20px] font-serif text-[clamp(1rem,1.2vw,1.15rem)] leading-[1.15] tracking-[-0.015em] text-ink border-b border-ink pb-[1px] hover:text-bubblegum-deep hover:border-bubblegum-deep transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {copy.faq.cta}
          </button>
        </div>

        {/* Right dashed-rule accordion list */}
        <div className="w-full border-b border-dashed border-ink/70">
          {copy.faq.items.map((item, index) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-trigger-${item.id}`;

            return (
              <div
                key={item.id}
                data-faq-row
                className="border-t border-dashed border-ink/70"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="group w-full py-[20px] sm:py-[24px] flex items-start justify-between gap-5 text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink rounded-[2px]"
                >
                  <div className="flex items-baseline gap-4 sm:gap-5 min-w-0">
                    <span className="font-mono text-[11px] font-medium tabular-nums text-ink-muted shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className="font-serif font-normal text-ink tracking-[-0.02em] leading-[1.16] transition-colors duration-150 group-hover:text-bubblegum-deep"
                      style={{ fontSize: 'clamp(1.12rem, 1.55vw, 1.48rem)' }}
                    >
                      {item.question}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`relative mt-[3px] flex items-center justify-center w-[26px] h-[26px] rounded-full border shrink-0 transition-[background-color,border-color,transform] duration-200 ${
                      isOpen
                        ? 'bg-ink border-ink text-bone rotate-45'
                        : 'bg-transparent border-ink/75 text-ink group-hover:bg-bubblegum group-hover:border-bubblegum group-hover:text-white'
                    }`}
                  >
                    <svg
                      viewBox="0 0 12 12"
                      className="w-[10px] h-[10px]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    >
                      <line x1="6" y1="1.5" x2="6" y2="10.5" />
                      <line x1="1.5" y1="6" x2="10.5" y2="6" />
                    </svg>
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className="m-0 pb-[24px] sm:pb-[28px] ps-[30px] sm:ps-[38px] pe-6 sm:pe-12 font-sans font-medium text-ink-muted leading-[1.52] tracking-[-0.008em] max-w-[680px]"
                      style={{ fontSize: 'clamp(0.84rem, 0.94vw, 0.94rem)' }}
                    >
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
