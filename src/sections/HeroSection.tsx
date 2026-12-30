import { SlowratLogo } from '../components/SlowratLogo';
import { StickerMenu } from '../components/StickerMenu';
import type { Locale, MenuActionKey, TranslationContent } from '../types';

interface HeroSectionProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  copy: TranslationContent;
  onNavigate: (section: MenuActionKey) => void;
  reducedMotion: boolean;
}

export function HeroSection({
  locale,
  onLocaleChange,
  copy,
  onNavigate,
  reducedMotion,
}: HeroSectionProps) {
  return (
    <header className="w-full px-[10px] sm:px-[14px] lg:px-[16px] pt-[10px] sm:pt-[12px]">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[22.5%_35.4%_22.1%_20%] items-start gap-y-6 lg:gap-y-0">
        {/* Column 1: Brand mark + editorial serif pitch */}
        <div className="flex flex-col items-start pr-4" data-hero-reveal>
          <a
            href="#top"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink rounded-[2px]"
          >
            <SlowratLogo />
          </a>

          <div className="mt-[22px] sm:mt-[26px] font-serif text-[clamp(1rem,1.26vw,1.22rem)] leading-[1.22] tracking-[-0.015em] text-ink">
            <p className="m-0">{copy.leftPitchLine1}</p>
            <p className="m-0">{copy.leftPitchLine2}</p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="mt-[18px] sm:mt-[20px] font-serif text-[clamp(1rem,1.26vw,1.22rem)] leading-[1.15] tracking-[-0.015em] text-ink border-b border-ink pb-[1px] hover:text-bubblegum-deep hover:border-bubblegum-deep transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {copy.leftCta}
          </button>
        </div>

        {/* Column 2: Primary headline + awards strip */}
        <div className="flex flex-col items-start md:col-span-2 lg:col-span-1 lg:order-none order-3 pr-3" data-hero-reveal>
          <h1
            className="m-0 font-sans font-semibold text-ink tracking-[-0.042em] leading-[0.98]"
            style={{
              fontSize: 'clamp(2.05rem, 3.35vw, 3.45rem)',
              textWrap: 'balance',
            }}
          >
            {copy.heroHeadline.map((line, index) => (
              <span key={index} className="block whitespace-nowrap">
                {line}
              </span>
            ))}
          </h1>
        </div>

        {/* Column 3: Concise positioning statement */}
        <div className="flex items-start lg:pt-[6px] lg:pl-[8px] pr-4 lg:order-none order-4" data-hero-reveal>
          <p className="m-0 font-sans text-[clamp(0.76rem,0.88vw,0.86rem)] font-medium leading-[1.3] tracking-[-0.012em] text-ink max-w-[270px]">
            {copy.strategyParagraph}
          </p>
        </div>

        {/* Column 4: Language pills + pink MENU sticker cluster */}
        <div className="flex items-start justify-start md:justify-end lg:justify-end lg:order-none order-2 lg:pt-[2px]" data-hero-reveal>
          <StickerMenu
            locale={locale}
            onLocaleChange={onLocaleChange}
            menuLabels={copy.menuLabels}
            onNavigate={onNavigate}
            reducedMotion={reducedMotion}
          />
        </div>
      </div>
    </header>
  );
}
