import { useRef } from 'react';
import { DisciplineIcons } from '../components/BrandMarks';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import type { ServiceKey, TranslationContent } from '../types';

interface WhatWeDoSectionProps {
  copy: TranslationContent;
  reducedMotion: boolean;
}

function ServiceIconCluster({
  serviceKey,
  tooltips,
}: {
  serviceKey: ServiceKey;
  tooltips: TranslationContent['disciplineTooltips'];
}) {
  if (serviceKey === 'strategy') {
    return (
      <span
        className="inline-flex items-center justify-center w-[20px] h-[20px] text-ink shrink-0"
        title="Strategy"
      >
        <svg
          viewBox="0 0 20 20"
          className="w-[18px] h-[18px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        >
          <path d="M5.6 2.2H14.4L18.4 10L14.4 17.8H5.6L1.6 10L5.6 2.2Z" />
          <text
            x="10"
            y="12.6"
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
            fontSize="7.4"
            fontWeight="700"
            fontFamily="DM Sans, sans-serif"
          >
            S
          </text>
        </svg>
      </span>
    );
  }

  if (serviceKey === 'identity') {
    return <DisciplineIcons tooltips={tooltips} items={['logo', 'brand', 'packaging']} />;
  }

  if (serviceKey === 'webDesign') {
    return (
      <div className="flex items-center gap-[8px] text-ink shrink-0" aria-label="Web design disciplines">
        <span className="inline-flex items-center text-[11px] font-extrabold tracking-[-0.04em] leading-none">
          UX
          <svg viewBox="0 0 10 10" className="w-[8px] h-[8px] ms-[1px]" fill="currentColor" aria-hidden="true">
            <path d="M5 0L6 3.2L9.3 2.5L7 5L9.3 7.5L6 6.8L5 10L4 6.8L0.7 7.5L3 5L0.7 2.5L4 3.2L5 0Z" />
          </svg>
        </span>
        <span className="inline-flex items-center text-[11px] font-extrabold tracking-[-0.04em] leading-none">
          UI
          <svg viewBox="0 0 10 10" className="w-[8px] h-[8px] ms-[1px]" fill="currentColor" aria-hidden="true">
            <path d="M5 0L6 3.2L9.3 2.5L7 5L9.3 7.5L6 6.8L5 10L4 6.8L0.7 7.5L3 5L0.7 2.5L4 3.2L5 0Z" />
          </svg>
        </span>
        <DisciplineIcons tooltips={tooltips} items={['web']} />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-[8px] text-ink shrink-0" aria-label="Development tools">
      <DisciplineIcons tooltips={tooltips} items={['motion']} />
      <svg viewBox="0 0 18 14" className="w-[16px] h-[12px]" fill="currentColor" aria-hidden="true">
        <path d="M1.2 1.8H4L5.6 8.2L7.8 1.8H10.2L12.2 8.2L14 1.8H16.8L13.5 12.2H11L9 6L7 12.2H4.5L1.2 1.8Z" />
      </svg>
    </div>
  );
}

export function WhatWeDoSection({ copy, reducedMotion }: WhatWeDoSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;
      const root = sectionRef.current;

      const headerLines = root.querySelectorAll<HTMLElement>('[data-service-head]');
      const rules = root.querySelectorAll<HTMLElement>('[data-service-rule]');
      const columns = root.querySelectorAll<HTMLElement>('[data-service-col]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 84%',
          once: true,
        },
      });

      if (headerLines.length > 0) {
        tl.from(headerLines, {
          yPercent: 105,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power4.out',
          clearProps: 'transform,opacity',
        });
      }

      if (rules.length > 0) {
        tl.from(
          rules,
          {
            scaleX: 0,
            transformOrigin: document.documentElement.dir === 'rtl' ? 'right center' : 'left center',
            duration: 0.65,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          '-=0.36'
        );
      }

      if (columns.length > 0) {
        tl.from(
          columns,
          {
            y: 20,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        );
      }

      ScrollTrigger.refresh();
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="what-we-do-heading"
      className="w-full px-[10px] sm:px-[14px] lg:px-[16px] pt-[56px] sm:pt-[88px] lg:pt-[116px] pb-[88px] sm:pb-[128px]"
    >
      {/* Eyebrow + monumental headline with TM / © / ® lockup */}
      <div className="mb-[56px] sm:mb-[76px] lg:mb-[92px]">
        <div className="overflow-hidden pb-[4px]">
          <p
            data-service-head
            className="m-0 font-serif text-ink tracking-[-0.02em] leading-[1.08]"
            style={{ fontSize: 'clamp(1.25rem, 1.9vw, 1.85rem)' }}
          >
            {copy.whatWeDo.eyebrow}
          </p>
        </div>

        <h2
          id="what-we-do-heading"
          className="m-0 mt-[6px] sm:mt-[8px] font-sans font-semibold text-ink tracking-[-0.045em] leading-[0.93]"
          style={{ fontSize: 'clamp(2.35rem, 4.9vw, 4.75rem)' }}
        >
          <span className="block overflow-hidden pb-[0.04em]">
            <span data-service-head className="inline-flex items-start gap-[4px] sm:gap-[6px]">
              <span>{copy.whatWeDo.headlineLine1}</span>
              <span
                dir="ltr"
                aria-hidden="true"
                className="inline-flex flex-col leading-none font-bold text-ink mt-[0.08em] select-none"
                style={{ fontSize: '0.26em' }}
              >
                <span className="tracking-[0.01em]">TM</span>
                <span className="flex items-center gap-[0.08em] -mt-[0.04em]" style={{ fontSize: '1.35em' }}>
                  <span>©</span>
                  <span>®</span>
                </span>
              </span>
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <span data-service-head className="inline-block">
              {copy.whatWeDo.headlineLine2}
            </span>
          </span>
        </h2>
      </div>

      {/* 4-column dashed-rule services grid (no carousel) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-[18px] lg:gap-x-[22px] gap-y-[40px] lg:gap-y-0">
        {copy.whatWeDo.services.map((service) => (
          <div key={service.key} className="flex flex-col">
            <div
              data-service-rule
              aria-hidden="true"
              className="w-full border-t border-dashed border-ink/75 mb-[18px] sm:mb-[22px]"
            />

            <div data-service-col className="flex flex-col">
              <div className="flex items-center justify-between gap-3 mb-[16px] sm:mb-[20px]">
                <ServiceIconCluster serviceKey={service.key} tooltips={copy.disciplineTooltips} />
                <h3
                  className="m-0 font-serif font-normal text-ink tracking-[-0.025em] leading-[1.05] text-end"
                  style={{ fontSize: 'clamp(1.25rem, 1.85vw, 1.78rem)' }}
                >
                  {service.title}
                </h3>
              </div>

              <p
                className="m-0 font-sans font-medium text-ink leading-[1.34] tracking-[-0.01em]"
                style={{
                  fontSize: 'clamp(0.76rem, 0.86vw, 0.84rem)',
                  textIndent: '2.4em',
                }}
              >
                {service.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
