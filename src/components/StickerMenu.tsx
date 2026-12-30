import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { LOCALES } from '../lib/translations';
import type { Locale, MenuActionKey, TranslationContent } from '../types';

interface StickerMenuProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  menuLabels: TranslationContent['menuLabels'];
  onNavigate: (section: MenuActionKey) => void;
  reducedMotion: boolean;
  compact?: boolean;
}

const MENU_LETTERS = ['M', 'E', 'N', 'U'] as const;

export function StickerMenu({
  locale,
  onLocaleChange,
  menuLabels,
  onNavigate,
  reducedMotion,
  compact = false,
}: StickerMenuProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isTriggerHovered, setIsTriggerHovered] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const items = containerRef.current?.querySelectorAll<HTMLElement>('[data-sticker-item]');
      if (!items || items.length === 0) return;

      if (isOpen) {
        if (reducedMotion) {
          gsap.set(items, { opacity: 1, y: 0, scale: 1 });
          return;
        }
        gsap.fromTo(
          items,
          { opacity: 0, y: -22, scale: 0.72 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.42,
            stagger: 0.055,
            ease: 'back.out(1.75)',
            overwrite: 'auto',
          }
        );
      } else {
        if (reducedMotion) {
          gsap.set(items, { opacity: 0 });
          return;
        }
        gsap.to(items, {
          opacity: 0,
          y: -14,
          scale: 0.78,
          duration: 0.18,
          stagger: 0.025,
          ease: 'power2.in',
          overwrite: 'auto',
        });
      }
    },
    { scope: containerRef, dependencies: [isOpen, reducedMotion] }
  );

  const handleSelect = (section: MenuActionKey) => {
    setIsOpen(false);
    onNavigate(section);
  };

  const triggerBg = compact
    ? isTriggerHovered
      ? 'bg-bubblegum'
      : 'bg-[#2d2d2d]'
    : isOpen && !isTriggerHovered
      ? 'bg-[#2a212e]'
      : 'bg-bubblegum';

  return (
    <div ref={containerRef} dir="ltr" className="relative flex items-center gap-[14px] shrink-0">
      {!compact && (
        <div className="flex items-center gap-[4px]" role="group" aria-label="Language switcher">
          {LOCALES.map((code) => {
            const active = code === locale;
            return (
              <button
                key={code}
                type="button"
                onClick={() => onLocaleChange(code)}
                aria-pressed={active}
                className={`h-[27px] min-w-[49px] rounded-full px-[10px] text-[12px] font-bold tracking-[0.01em] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                  active
                    ? 'bg-ink text-bone border border-ink'
                    : 'bg-transparent text-ink border border-ink hover:bg-ink/8'
                }`}
              >
                {code}
              </button>
            );
          })}
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        onMouseEnter={() => setIsTriggerHovered(true)}
        onMouseLeave={() => setIsTriggerHovered(false)}
        aria-expanded={isOpen}
        aria-controls="sticker-menu-cluster"
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        className="flex items-center cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink rounded-full"
      >
        {MENU_LETTERS.map((letter, index) => (
          <span
            key={letter}
            className={`relative flex items-center justify-center w-[26px] h-[26px] rounded-full text-[11px] font-bold text-white transition-colors duration-150 ${
              index > 0 ? '-ml-[2.5px]' : ''
            } ${triggerBg}`}
          >
            {isOpen ? (
              index === 3 ? (
                <svg
                  viewBox="0 0 12 12"
                  className="w-[10px] h-[10px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="2.2" y1="2.2" x2="9.8" y2="9.8" />
                  <line x1="9.8" y1="2.2" x2="2.2" y2="9.8" />
                </svg>
              ) : null
            ) : (
              letter
            )}
          </span>
        ))}
      </button>

      <nav
        id="sticker-menu-cluster"
        aria-label="Primary navigation"
        aria-hidden={!isOpen}
        className={`absolute top-[42px] w-[190px] h-[182px] z-40 ${
          locale === 'ARA' ? 'left-[-2px]' : 'right-[-2px]'
        } ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
      >
        <button
          type="button"
          data-sticker-item
          tabIndex={isOpen ? 0 : -1}
          onClick={() => handleSelect('work')}
          style={{ opacity: 0, transform: 'rotate(-16deg)' }}
          className="absolute top-[2px] right-[18px] w-[124px] h-[42px] rounded-full bg-[#241e27] text-bone text-[12px] font-bold tracking-[0.04em] uppercase flex items-center justify-center transition-[background-color,transform] duration-150 hover:bg-bubblegum hover:text-white hover:scale-[1.06] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {menuLabels.work}
        </button>

        <button
          type="button"
          data-sticker-item
          tabIndex={isOpen ? 0 : -1}
          onClick={() => handleSelect('about')}
          style={{ opacity: 0, transform: 'rotate(14deg)' }}
          className="absolute top-[52px] right-[-10px] w-[96px] h-[38px] rounded-[1px] bg-[#241e27] text-bone text-[12px] font-bold tracking-[0.04em] uppercase flex items-center justify-center transition-[background-color,transform] duration-150 hover:bg-bubblegum hover:text-white hover:scale-[1.06] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {menuLabels.about}
        </button>

        <button
          type="button"
          data-sticker-item
          tabIndex={isOpen ? 0 : -1}
          onClick={() => handleSelect('services')}
          style={{ opacity: 0, transform: 'rotate(24deg)' }}
          className="group absolute top-[62px] left-[2px] w-[114px] h-[54px] flex items-center justify-center cursor-pointer transition-transform duration-150 hover:scale-[1.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink rounded-full"
        >
          <svg
            viewBox="0 0 116 54"
            className="absolute inset-0 w-full h-full text-[#241e27] transition-colors duration-150 group-hover:text-bubblegum"
            fill="currentColor"
            aria-hidden="true"
          >
            <circle cx="24" cy="24" r="19" />
            <circle cx="46" cy="21" r="19" />
            <circle cx="69" cy="22" r="19" />
            <circle cx="92" cy="27" r="18" />
            <circle cx="34" cy="34" r="16" />
            <circle cx="58" cy="34" r="17" />
            <circle cx="80" cy="35" r="16" />
          </svg>
          <span className="relative z-10 text-bone text-[11.5px] font-bold tracking-[0.03em] uppercase transition-colors duration-150 group-hover:text-white whitespace-nowrap">
            {menuLabels.services}
          </span>
        </button>

        <button
          type="button"
          data-sticker-item
          tabIndex={isOpen ? 0 : -1}
          onClick={() => handleSelect('contact')}
          style={{ opacity: 0, transform: 'rotate(-34deg)' }}
          className="absolute top-[118px] right-[8px] w-[124px] h-[42px] rounded-full bg-[#241e27] text-bone text-[12px] font-bold tracking-[0.04em] uppercase flex items-center justify-center transition-[background-color,transform] duration-150 hover:bg-bubblegum hover:text-white hover:scale-[1.06] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {menuLabels.contact}
        </button>
      </nav>
    </div>
  );
}
