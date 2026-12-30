import { useEffect, useState } from 'react';
import { SlowratLogo } from './SlowratLogo';
import { StickerMenu } from './StickerMenu';
import type { Locale, MenuActionKey, TranslationContent } from '../types';

interface StickyHeaderProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  menuLabels: TranslationContent['menuLabels'];
  onNavigate: (section: MenuActionKey) => void;
  reducedMotion: boolean;
}

export function StickyHeader({
  locale,
  onLocaleChange,
  menuLabels,
  onNavigate,
  reducedMotion,
}: StickyHeaderProps) {
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 240);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed top-0 inset-x-0 z-30 flex items-center justify-between px-[10px] sm:px-[14px] lg:px-[16px] h-[58px] bg-bone/92 backdrop-blur-[6px] transition-[opacity,transform] duration-200 ease-out ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 -translate-y-full pointer-events-none'
      }`}
    >
      <a
        href="#top"
        tabIndex={visible ? 0 : -1}
        className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink rounded-[2px]"
      >
        <SlowratLogo />
      </a>

      <StickerMenu
        locale={locale}
        onLocaleChange={onLocaleChange}
        menuLabels={menuLabels}
        onNavigate={onNavigate}
        reducedMotion={reducedMotion}
        compact
      />
    </div>
  );
}
