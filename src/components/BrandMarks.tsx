import type { DisciplineKey, TranslationContent } from '../types';

export function RedDotMark() {
  return (
    <div className="flex flex-col items-center gap-[3px] shrink-0" aria-hidden="true">
      <svg viewBox="0 0 40 40" className="w-[24px] h-[24px] text-ink" fill="currentColor">
        <path d="M20 2a18 18 0 0 1 6.2 1.1C21.2 4.8 14.3 9.7 10.6 15.6c-1.8 2.9-2.8 5.6-3.2 8.2A18 18 0 0 1 20 2Z" />
        <path d="M29.4 4.7a18 18 0 0 1 4.4 3.8C27.2 9.9 18.6 16.4 13.7 25.1c-1.3 2.3-2.1 4.5-2.5 6.4a18.2 18.2 0 0 1-3.1-4.3c.8-3.8 2.6-8.1 5.8-12.3 4.3-5.6 10-9.1 15.5-10.2Z" />
        <path d="M35.5 11.1a18 18 0 0 1 2 5.3c-6.8 1.4-14.2 6.8-18.8 14.6-1 1.7-1.8 3.5-2.4 5.2a18 18 0 0 1-3.5-2.2c1-3.4 2.7-7.1 5.5-10.8 4.6-6.2 11.1-10.8 17.2-12.1Z" />
        <path d="M37.9 19.6a18 18 0 0 1-.8 6.4c-5.4 1.6-10.9 5.8-14.5 11.6-.9.2-1.8.3-2.7.4 1.7-4.9 5-9.7 9.4-13.2 2.9-2.4 5.9-4.1 8.6-5.2Z" />
        <path d="M35.6 29.2a18 18 0 0 1-9.6 7.8c2.6-3.5 6-6.2 9.6-7.8Z" />
      </svg>
      <span className="text-[7px] font-medium tracking-[0.01em] text-ink leading-none whitespace-nowrap">
        reddot award
      </span>
    </div>
  );
}

export function AwwwardsWordmark() {
  return (
    <span
      className="font-sans font-extrabold tracking-[-0.045em] text-ink leading-none whitespace-nowrap shrink-0"
      style={{ fontSize: 'clamp(0.85rem, 1.1vw, 1.05rem)' }}
    >
      awwwards.
    </span>
  );
}

interface PragueBadgeProps {
  line1: string;
  line2: string;
}

export function PragueBadge({ line1, line2 }: PragueBadgeProps) {
  return (
    <div className="flex items-center gap-[5px] shrink-0" aria-label={`${line1} ${line2}`}>
      <svg
        viewBox="0 0 18 12"
        className="w-[15px] h-[10px] text-ink shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <rect x="0.8" y="0.8" width="16.4" height="10.4" rx="0.5" />
        <path d="M0.8 0.8L8.4 6L0.8 11.2" />
        <line x1="8.4" y1="6" x2="17.2" y2="6" />
      </svg>
      <div className="flex flex-col leading-[0.95] text-[7.5px] font-extrabold tracking-[0.02em] text-ink uppercase whitespace-nowrap">
        <span>{line1}</span>
        <span>{line2}</span>
      </div>
    </div>
  );
}

interface DisciplineIconsProps {
  tooltips: TranslationContent['disciplineTooltips'];
  items?: readonly DisciplineKey[];
}

const DEFAULT_ITEMS: readonly DisciplineKey[] = ['logo', 'brand', 'web', 'motion'];

export function DisciplineIcons({ tooltips, items = DEFAULT_ITEMS }: DisciplineIconsProps) {
  return (
    <div className="flex items-center gap-[9px] text-ink" aria-label="Project disciplines">
      {items.map((key) => {
        if (key === 'logo') {
          return (
            <span
              key={key}
              className="inline-flex items-center justify-center w-[18px] h-[18px]"
              title={tooltips.logo}
            >
              <svg viewBox="0 0 20 18" className="w-[17px] h-[16px]" fill="none" stroke="currentColor" strokeWidth="1.35">
                <path d="M10 1.8L18.4 16.4H1.6L10 1.8Z" strokeLinejoin="round" />
                <text
                  x="10"
                  y="13.8"
                  textAnchor="middle"
                  fill="currentColor"
                  stroke="none"
                  fontSize="7.2"
                  fontWeight="700"
                  fontFamily="DM Sans, sans-serif"
                >
                  L
                </text>
              </svg>
            </span>
          );
        }

        if (key === 'brand') {
          return (
            <span
              key={key}
              className="inline-flex items-center justify-center w-[18px] h-[18px]"
              title={tooltips.brand}
            >
              <svg viewBox="0 0 18 18" className="w-[16px] h-[16px]" fill="none" stroke="currentColor" strokeWidth="1.35">
                <circle cx="9" cy="9" r="7.5" />
                <text
                  x="9"
                  y="11.6"
                  textAnchor="middle"
                  fill="currentColor"
                  stroke="none"
                  fontSize="7.2"
                  fontWeight="700"
                  fontFamily="DM Sans, sans-serif"
                >
                  B
                </text>
              </svg>
            </span>
          );
        }

        if (key === 'web') {
          return (
            <span
              key={key}
              className="inline-flex items-center justify-center w-[18px] h-[18px]"
              title={tooltips.web}
            >
              <svg viewBox="0 0 18 18" className="w-[15px] h-[15px]" fill="none" stroke="currentColor" strokeWidth="1.35">
                <rect x="1.5" y="1.5" width="15" height="15" rx="1.6" />
                <text
                  x="9"
                  y="11.6"
                  textAnchor="middle"
                  fill="currentColor"
                  stroke="none"
                  fontSize="6.8"
                  fontWeight="700"
                  fontFamily="DM Sans, sans-serif"
                >
                  W
                </text>
              </svg>
            </span>
          );
        }

        if (key === 'packaging') {
          return (
            <span
              key={key}
              className="inline-flex items-center justify-center w-[18px] h-[18px]"
              title={tooltips.packaging}
            >
              <svg viewBox="0 0 18 20" className="w-[15px] h-[17px]" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round">
                <line x1="9" y1="0.8" x2="9" y2="4.2" strokeLinecap="round" />
                <path d="M9 4.2L15.6 9.4V18.2H2.4V9.4L9 4.2Z" />
                <text
                  x="9"
                  y="14.5"
                  textAnchor="middle"
                  fill="currentColor"
                  stroke="none"
                  fontSize="7"
                  fontWeight="700"
                  fontFamily="DM Sans, sans-serif"
                >
                  P
                </text>
              </svg>
            </span>
          );
        }

        return (
          <span
            key={key}
            className="inline-flex items-center justify-center w-[18px] h-[18px]"
            title={tooltips.motion}
          >
            <svg viewBox="0 0 18 18" className="w-[15px] h-[15px]" fill="currentColor">
              <path d="M5 3.5H13.5V9.5H10.5L10.5 6.5H5V3.5Z" />
              <path d="M4.5 9.2L10.5 9.2L10.5 14.8L4.5 9.2Z" />
              <path d="M8.5 8.5L13 13L11.2 14.8L6.7 10.3L8.5 8.5Z" />
            </svg>
          </span>
        );
      })}
    </div>
  );
}
