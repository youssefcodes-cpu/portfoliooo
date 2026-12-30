import { useEffect, useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import type { NavSectionKey, TranslationContent } from '../types';

interface InfoModalProps {
  section: NavSectionKey | null;
  content: TranslationContent['overlayContent'];
  onClose: () => void;
  reducedMotion: boolean;
}

export function InfoModal({ section, content, onClose, reducedMotion }: InfoModalProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!section) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [section, onClose]);

  useGSAP(
    () => {
      if (!section || !backdropRef.current || !panelRef.current) return;
      if (reducedMotion) return;
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'power2.out' });
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 18, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: 'power3.out' }
      );
    },
    { dependencies: [section, reducedMotion] }
  );

  if (!section) return null;
  const active = content[section];

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ya-modal-title"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className={`w-full rounded-[6px] bg-bone text-ink p-6 sm:p-8 border border-ink/15 my-auto ${
          active.previewImage ? 'max-w-[760px]' : 'max-w-[540px]'
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-ink/12">
          <h2
            id="ya-modal-title"
            className="font-sans font-semibold tracking-[-0.03em] text-[26px] sm:text-[32px] leading-[1.05]"
          >
            {active.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={active.actionLabel}
            className="h-[30px] px-3.5 rounded-full border border-ink text-[11px] font-bold uppercase tracking-[0.04em] hover:bg-bubblegum hover:border-bubblegum hover:text-white transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {active.actionLabel}
          </button>
        </div>

        {active.previewImage && (
          <div className="mt-5 w-full aspect-[1907/968] overflow-hidden rounded-[4px] ring-1 ring-ink/10 bg-ink/5">
            <img
              src={active.previewImage}
              alt={active.previewAlt ?? active.title}
              decoding="async"
              referrerPolicy="no-referrer"
              className="block w-full h-full object-cover"
            />
          </div>
        )}

        <p className="mt-5 font-serif text-[16px] sm:text-[17px] leading-[1.45] text-ink-muted">
          {active.lead}
        </p>

        <ul className="mt-5 divide-y divide-ink/12">
          {active.items.map((item) => (
            <li key={item.label} className="py-3 grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1 sm:gap-4">
              <span className="text-[12px] font-bold uppercase tracking-[0.02em] text-ink">
                {item.label}
              </span>
              <span className="text-[13.5px] leading-[1.45] text-ink-muted">
                {item.detail}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
