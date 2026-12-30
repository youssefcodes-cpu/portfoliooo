import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import type { ProcessStepKey, TranslationContent } from '../types';

interface HowWeWorkSectionProps {
  copy: TranslationContent;
  reducedMotion: boolean;
}

function FourDsMark() {
  return (
    <svg
      viewBox="0 0 68 24"
      className="w-[54px] sm:w-[66px] h-auto text-[#f3f0e8] shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      {/* Left bar */}
      <rect x="2" y="2" width="4.5" height="20" />
      {/* First curved D slice */}
      <path d="M9.5 2C14.8 4.2 14.8 19.8 9.5 22C11.4 18.2 11.4 5.8 9.5 2Z" />
      {/* Solid D letterform */}
      <path d="M16 2H26.5C34.2 2 38.8 6.1 38.8 12C38.8 17.9 34.2 22 26.5 22H16V2ZM23.2 7.2V16.8H26.2C29.6 16.8 31.6 14.9 31.6 12C31.6 9.1 29.6 7.2 26.2 7.2H23.2Z" />
      {/* Second curved D slice */}
      <path d="M40.5 2C47 4.2 47 19.8 40.5 22L44.8 22C50.4 18.4 50.4 5.6 44.8 2H40.5Z" />
      {/* Third curved D slice */}
      <path d="M51 2C57.5 4.2 57.5 19.8 51 22L54.8 22C61.2 18.4 61.2 5.6 54.8 2H51Z" />
      {/* Far right outer arc */}
      <path d="M59.2 2C65.2 5.2 65.2 18.8 59.2 22C63 18.4 63 5.6 59.2 2Z" />
    </svg>
  );
}

function StepIcon({ stepKey }: { stepKey: ProcessStepKey }) {
  if (stepKey === 'discovery') {
    return (
      <svg
        viewBox="0 0 28 20"
        className="w-[24px] h-[18px] text-[#f3f0e8]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <line x1="1" y1="10" x2="2" y2="10" />
        <line x1="5" y1="10" x2="6" y2="10" />
        <line x1="9" y1="10" x2="10" y2="10" />
        <path d="M13 3L19.5 17" />
        <path d="M19.5 3L13 17" />
        <line x1="20" y1="1" x2="20" y2="19" />
      </svg>
    );
  }

  if (stepKey === 'direction') {
    return (
      <svg
        viewBox="0 0 24 20"
        className="w-[22px] h-[18px] text-[#f3f0e8]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <line x1="2" y1="18" x2="22" y2="18" />
        <line x1="8" y1="15" x2="8" y2="4" />
        <polyline points="4.5,7.5 8,4 11.5,7.5" />
        <line x1="16" y1="15" x2="16" y2="4" />
        <polyline points="12.5,7.5 16,4 19.5,7.5" />
      </svg>
    );
  }

  if (stepKey === 'design') {
    return (
      <svg
        viewBox="0 0 20 20"
        className="w-[18px] h-[18px] text-[#f3f0e8]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <line x1="10" y1="2" x2="10" y2="18" />
        <line x1="2" y1="10" x2="18" y2="10" />
        <line x1="4.4" y1="4.4" x2="15.6" y2="15.6" />
        <line x1="15.6" y1="4.4" x2="4.4" y2="15.6" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 20 20"
      className="w-[18px] h-[18px] text-[#f3f0e8]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polygon points="10,2 17.5,6.2 17.5,13.8 10,18 2.5,13.8 2.5,6.2" />
      <polyline points="2.5,6.2 10,10.4 17.5,6.2" />
      <line x1="10" y1="10.4" x2="10" y2="18" />
    </svg>
  );
}

export function HowWeWorkSection({ copy, reducedMotion }: HowWeWorkSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;
      const root = sectionRef.current;

      const panel = root.querySelector<HTMLElement>('[data-process-panel]');
      const headLines = root.querySelectorAll<HTMLElement>('[data-process-head]');
      const mark = root.querySelector<HTMLElement>('[data-process-mark]');
      const steps = root.querySelectorAll<HTMLElement>('[data-process-step]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 84%',
          once: true,
        },
      });

      if (panel) {
        tl.from(panel, {
          y: 28,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      if (headLines.length > 0) {
        tl.from(
          headLines,
          {
            yPercent: 108,
            opacity: 0,
            duration: 0.68,
            stagger: 0.06,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        );
      }

      if (mark) {
        tl.from(
          mark,
          {
            opacity: 0,
            x: 12,
            duration: 0.55,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.52'
        );
      }

      if (steps.length > 0) {
        tl.from(
          steps,
          {
            y: 22,
            opacity: 0,
            duration: 0.62,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.35'
        );
      }

      ScrollTrigger.refresh();
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="how-we-work-heading"
      className="w-full px-[10px] sm:px-[14px] lg:px-[16px] pb-[64px] sm:pb-[88px]"
    >
      <div
        data-process-panel
        className="w-full rounded-[8px] bg-[#2a2a28] text-[#f3f0e8] px-[20px] sm:px-[32px] lg:px-[38px] pt-[30px] sm:pt-[40px] lg:pt-[44px] pb-[42px] sm:pb-[54px] lg:pb-[60px]"
      >
        {/* Top bar: eyebrow + headline on start, 4 D's emblem on end */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <div className="max-w-[780px]">
            <div className="overflow-hidden pb-[4px]">
              <p
                data-process-head
                className="m-0 font-serif text-[#f3f0e8] tracking-[-0.02em] leading-[1.1]"
                style={{ fontSize: 'clamp(1.2rem, 1.7vw, 1.68rem)' }}
              >
                {copy.howWeWork.eyebrow}
              </p>
            </div>

            <h2
              id="how-we-work-heading"
              className="m-0 mt-[10px] sm:mt-[14px] font-sans font-semibold text-[#f3f0e8] tracking-[-0.04em] leading-[1.0]"
              style={{ fontSize: 'clamp(1.85rem, 3.65vw, 3.55rem)' }}
            >
              {copy.howWeWork.headlineLines.map((line, index) => (
                <span key={index} className="block overflow-hidden pb-[0.06em]">
                  <span data-process-head className="block">
                    {line}
                  </span>
                </span>
              ))}
            </h2>
          </div>

          <div data-process-mark className="self-start sm:pt-[2px]">
            <FourDsMark />
          </div>
        </div>

        {/* 4-column process steps */}
        <div className="mt-[64px] sm:mt-[88px] lg:mt-[118px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-[20px] lg:gap-x-[26px] gap-y-[36px] lg:gap-y-0">
          {copy.howWeWork.steps.map((step) => (
            <div key={step.key} data-process-step className="flex flex-col">
              <div className="mb-[12px] sm:mb-[14px]">
                <StepIcon stepKey={step.key} />
              </div>

              <h3
                className="m-0 font-serif font-normal text-[#f3f0e8] tracking-[-0.02em] leading-[1.08] mb-[14px] sm:mb-[16px]"
                style={{ fontSize: 'clamp(1.3rem, 1.85vw, 1.78rem)' }}
              >
                {step.title}
              </h3>

              <p
                className="m-0 font-sans font-normal text-[#e9e5dc] leading-[1.36] tracking-[-0.008em]"
                style={{
                  fontSize: 'clamp(0.75rem, 0.85vw, 0.82rem)',
                  textIndent: '2.2em',
                }}
              >
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
