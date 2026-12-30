import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import type { MenuActionKey, TranslationContent } from '../types';

interface AboutSectionProps {
  copy: TranslationContent;
  onContact: (section: MenuActionKey) => void;
  reducedMotion: boolean;
}

export function AboutSection({ copy, onContact, reducedMotion }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;
      const root = sectionRef.current;

      const headLines = root.querySelectorAll<HTMLElement>('[data-about-head]');
      const bodyBlocks = root.querySelectorAll<HTMLElement>('[data-about-body]');
      const rules = root.querySelectorAll<HTMLElement>('[data-about-rule]');
      const facts = root.querySelectorAll<HTMLElement>('[data-about-fact]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 84%',
          once: true,
        },
      });

      if (headLines.length > 0) {
        tl.from(headLines, {
          yPercent: 108,
          opacity: 0,
          duration: 0.7,
          stagger: 0.065,
          ease: 'power4.out',
          clearProps: 'transform,opacity',
        });
      }

      if (bodyBlocks.length > 0) {
        tl.from(
          bodyBlocks,
          {
            y: 20,
            opacity: 0,
            duration: 0.62,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        );
      }

      if (rules.length > 0) {
        tl.from(
          rules,
          {
            scaleX: 0,
            transformOrigin: document.documentElement.dir === 'rtl' ? 'right center' : 'left center',
            duration: 0.58,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          '-=0.38'
        );
      }

      if (facts.length > 0) {
        tl.from(
          facts,
          {
            y: 14,
            opacity: 0,
            duration: 0.5,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.42'
        );
      }

      ScrollTrigger.refresh();
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="w-full px-[10px] sm:px-[14px] lg:px-[16px] pt-[40px] sm:pt-[64px] lg:pt-[84px] pb-[64px] sm:pb-[88px] lg:pb-[104px]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[44%_56%] gap-y-10 lg:gap-x-12 items-start">
        {/* Left: Eyebrow + display headline + link */}
        <div className="flex flex-col items-start">
          <div className="overflow-hidden pb-[4px]">
            <p
              data-about-head
              className="m-0 font-serif text-ink tracking-[-0.02em] leading-[1.08]"
              style={{ fontSize: 'clamp(1.2rem, 1.75vw, 1.72rem)' }}
            >
              {copy.about.eyebrow}
            </p>
          </div>

          <h2
            id="about-heading"
            className="m-0 mt-[8px] font-sans font-semibold text-ink tracking-[-0.042em] leading-[0.95]"
            style={{ fontSize: 'clamp(2.1rem, 3.85vw, 3.7rem)' }}
          >
            {copy.about.headlineLines.map((line, index) => (
              <span key={index} className="block overflow-hidden pb-[0.05em]">
                <span data-about-head className="block">
                  {line}
                </span>
              </span>
            ))}
          </h2>

          <button
            type="button"
            data-about-body
            onClick={() => onContact('contact')}
            className="mt-[24px] sm:mt-[28px] font-serif text-[clamp(1.02rem,1.25vw,1.2rem)] leading-[1.15] tracking-[-0.015em] text-ink border-b border-ink pb-[1px] hover:text-bubblegum-deep hover:border-bubblegum-deep transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {copy.about.cta}
          </button>
        </div>

        {/* Right: Editorial paragraphs + 3-row dashed facts strip */}
        <div className="flex flex-col lg:pt-[28px]">
          <p
            data-about-body
            className="m-0 font-serif text-ink leading-[1.36] tracking-[-0.015em] max-w-[660px]"
            style={{
              fontSize: 'clamp(1.08rem, 1.48vw, 1.42rem)',
              textIndent: '2.2em',
            }}
          >
            {copy.about.paragraph1}
          </p>

          <p
            data-about-body
            className="m-0 mt-[20px] sm:mt-[24px] font-sans font-medium text-ink-muted leading-[1.48] tracking-[-0.01em] max-w-[640px]"
            style={{ fontSize: 'clamp(0.84rem, 0.96vw, 0.95rem)' }}
          >
            {copy.about.paragraph2}
          </p>

          {/* Founders & Stack */}
          <div className="mt-[40px] sm:mt-[48px] w-full max-w-[660px] grid grid-cols-1 sm:grid-cols-2 gap-x-[24px] gap-y-[28px]">
            {copy.about.team.map((member) => (
              <div key={member.name} data-about-fact className="flex flex-col">
                <div
                  data-about-rule
                  aria-hidden="true"
                  className="w-full border-t border-dashed border-ink/70 mb-[16px]"
                />
                <div className="flex items-baseline justify-between gap-2">
                  <h3
                    className="m-0 font-serif font-normal text-ink tracking-[-0.02em] leading-[1.08]"
                    style={{ fontSize: 'clamp(1.25rem, 1.65vw, 1.58rem)' }}
                  >
                    {member.name}
                  </h3>
                  <span className="font-sans font-bold uppercase tracking-[0.02em] text-[10.5px] text-ink-muted whitespace-nowrap">
                    {member.role}
                  </span>
                </div>
                <p
                  dir="ltr"
                  className="m-0 mt-[8px] font-mono text-[11.5px] font-medium text-ink tracking-[-0.01em] text-start"
                >
                  {member.stack}
                </p>
                <p className="m-0 mt-[10px] font-sans font-medium text-ink-muted text-[13px] leading-[1.42]">
                  {member.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-[36px] sm:mt-[42px] w-full max-w-[660px]">
            {copy.about.facts.map((fact) => (
              <div key={fact.label} className="w-full">
                <div
                  data-about-rule
                  aria-hidden="true"
                  className="w-full border-t border-dashed border-ink/70"
                />
                <div
                  data-about-fact
                  className="py-[16px] sm:py-[18px] grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-1 sm:gap-5 items-baseline"
                >
                  <span className="font-sans font-bold uppercase tracking-[0.02em] text-[11px] text-ink">
                    {fact.label}
                  </span>
                  <span
                    className="font-sans font-medium text-ink leading-[1.38] tracking-[-0.008em]"
                    style={{ fontSize: 'clamp(0.82rem, 0.92vw, 0.9rem)' }}
                  >
                    {fact.value}
                  </span>
                </div>
              </div>
            ))}
            <div
              data-about-rule
              aria-hidden="true"
              className="w-full border-t border-dashed border-ink/70"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
