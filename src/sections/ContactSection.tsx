import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import type { TranslationContent } from '../types';

interface ContactSectionProps {
  copy: TranslationContent;
  reducedMotion: boolean;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Country code + number, digits only (no "+", spaces or leading 00). Tunisia: 216XXXXXXXX
const WHATSAPP_NUMBER = '21629686207';

export function ContactSection({ copy, reducedMotion }: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [selectedScope, setSelectedScope] = useState<number>(1);
  const [message, setMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<boolean>(false);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;
      const root = sectionRef.current;

      const panel = root.querySelector<HTMLElement>('[data-contact-panel]');
      const headLines = root.querySelectorAll<HTMLElement>('[data-contact-head]');
      const formBlock = root.querySelector<HTMLElement>('[data-contact-form]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 86%',
          once: true,
        },
      });

      if (panel) {
        tl.from(panel, {
          y: 26,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      if (headLines.length > 0) {
        tl.from(
          headLines,
          {
            yPercent: 105,
            opacity: 0,
            duration: 0.65,
            stagger: 0.06,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        );
      }

      if (formBlock) {
        tl.from(
          formBlock,
          {
            y: 18,
            opacity: 0,
            duration: 0.6,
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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError(copy.contact.errorRequired);
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setError(copy.contact.errorEmail);
      return;
    }

    const text = [
      `${copy.contact.nameLabel}: ${trimmedName}`,
      `${copy.contact.emailFieldLabel}: ${trimmedEmail}`,
      `${copy.contact.scopeLabel}: ${copy.contact.scopeOptions[selectedScope]}`,
      `${copy.contact.messageLabel}:\n${trimmedMessage}`,
    ].join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    const tab = window.open(url, '_blank');

    if (tab) {
      tab.opener = null;
    } else {
      // Popup blocked: open WhatsApp in the current tab instead
      window.location.href = url;
    }

    setError(null);
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSelectedScope(1);
    setError(null);
    setSubmitted(false);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full px-[10px] sm:px-[14px] lg:px-[16px] pt-[8px] pb-[10px]"
    >
      <div
        data-contact-panel
        className="w-full rounded-[8px] bg-[#2a2a28] text-[#f3f0e8] px-[20px] sm:px-[32px] lg:px-[38px] py-[38px] sm:py-[48px] lg:py-[56px]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[44%_56%] gap-y-12 lg:gap-x-12 items-start">
          {/* Left column: headline & studio contact details */}
          <div className="flex flex-col items-start">
            <div className="overflow-hidden pb-[4px]">
              <p
                data-contact-head
                className="m-0 font-serif text-[#f3f0e8] tracking-[-0.02em] leading-[1.08]"
                style={{ fontSize: 'clamp(1.2rem, 1.75vw, 1.7rem)' }}
              >
                {copy.contact.eyebrow}
              </p>
            </div>

            <h2
              id="contact-heading"
              className="m-0 mt-[8px] font-sans font-semibold text-[#f3f0e8] tracking-[-0.042em] leading-[0.95]"
              style={{ fontSize: 'clamp(2.2rem, 4.1vw, 3.9rem)' }}
            >
              <span className="block overflow-hidden pb-[0.04em]">
                <span data-contact-head className="block">
                  {copy.contact.headlineLine1}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-contact-head className="block">
                  {copy.contact.headlineLine2}
                </span>
              </span>
            </h2>

            <p
              data-contact-head
              className="m-0 mt-[20px] font-sans font-normal text-[#e9e5dc]/85 leading-[1.45] max-w-[380px]"
              style={{ fontSize: 'clamp(0.84rem, 0.94vw, 0.92rem)' }}
            >
              {copy.contact.lead}
            </p>

            <div className="mt-[34px] sm:mt-[42px] w-full max-w-[380px] border-t border-dashed border-[#f3f0e8]/25">
              <div className="py-[12px] flex items-baseline justify-between gap-4 border-b border-dashed border-[#f3f0e8]/25">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.03em] text-[#e9e5dc]/65">
                  {copy.contact.emailLabel}
                </span>
                <a
                  href={`mailto:${copy.contact.email}`}
                  dir="ltr"
                  className="font-mono text-[12px] text-[#f3f0e8] hover:text-bubblegum transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bubblegum rounded-[2px]"
                >
                  {copy.contact.email}
                </a>
              </div>

              <div className="py-[12px] flex items-baseline justify-between gap-4 border-b border-dashed border-[#f3f0e8]/25">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.03em] text-[#e9e5dc]/65">
                  {copy.contact.foundersLabel}
                </span>
                <span className="font-sans text-[12.5px] font-medium text-[#f3f0e8]">
                  {copy.contact.founders}
                </span>
              </div>

              <div className="py-[12px] flex items-baseline justify-between gap-4 border-b border-dashed border-[#f3f0e8]/25">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.03em] text-[#e9e5dc]/65">
                  {copy.contact.languagesLabel}
                </span>
                <span className="font-sans text-[12.5px] font-medium text-[#f3f0e8]">
                  {copy.contact.languages}
                </span>
              </div>
            </div>
          </div>

          {/* Right column: editorial contact form */}
          <div data-contact-form className="w-full lg:pt-[18px]">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="w-full border-t border-b border-dashed border-[#f3f0e8]/35 py-[40px] sm:py-[52px] flex flex-col items-start gap-4"
              >
                <span className="inline-block w-[12px] h-[12px] rounded-full bg-bubblegum" aria-hidden="true" />
                <h3
                  className="m-0 font-serif font-normal text-[#f3f0e8] tracking-[-0.02em] leading-[1.08]"
                  style={{ fontSize: 'clamp(1.6rem, 2.4vw, 2.2rem)' }}
                >
                  {copy.contact.successTitle}
                </h3>
                <p className="m-0 font-sans text-[14.5px] text-[#e9e5dc]/85 leading-[1.5] max-w-[460px]">
                  {copy.contact.successBody}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-2 h-[38px] px-5 rounded-full border border-[#f3f0e8]/60 text-[#f3f0e8] text-[11.5px] font-bold uppercase tracking-[0.03em] hover:bg-bubblegum hover:border-bubblegum hover:text-white transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bubblegum"
                >
                  {copy.contact.resetLabel}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-[24px] sm:gap-[26px]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[22px] sm:gap-[26px]">
                  <label className="flex flex-col gap-[8px]">
                    <span className="text-[11px] font-bold uppercase tracking-[0.03em] text-[#e9e5dc]/75">
                      {copy.contact.nameLabel}
                    </span>
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder={copy.contact.namePlaceholder}
                      className="w-full bg-transparent border-0 border-b border-[#f3f0e8]/35 focus:border-bubblegum py-[10px] text-[15px] font-sans text-[#f3f0e8] placeholder:text-[#e9e5dc]/35 focus:outline-none transition-colors duration-150 rounded-none"
                    />
                  </label>

                  <label className="flex flex-col gap-[8px]">
                    <span className="text-[11px] font-bold uppercase tracking-[0.03em] text-[#e9e5dc]/75">
                      {copy.contact.emailFieldLabel}
                    </span>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder={copy.contact.emailPlaceholder}
                      className="w-full bg-transparent border-0 border-b border-[#f3f0e8]/35 focus:border-bubblegum py-[10px] text-[15px] font-sans text-[#f3f0e8] placeholder:text-[#e9e5dc]/35 focus:outline-none transition-colors duration-150 rounded-none"
                    />
                  </label>
                </div>

                <fieldset className="m-0 p-0 border-0 flex flex-col gap-[10px]">
                  <legend className="text-[11px] font-bold uppercase tracking-[0.03em] text-[#e9e5dc]/75 p-0">
                    {copy.contact.scopeLabel}
                  </legend>
                  <div className="flex flex-wrap gap-[8px]">
                    {copy.contact.scopeOptions.map((option, idx) => {
                      const active = idx === selectedScope;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedScope(idx)}
                          aria-pressed={active}
                          className={`h-[32px] px-[14px] rounded-full text-[11.5px] font-bold tracking-[0.01em] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bubblegum ${
                            active
                              ? 'bg-[#f3f0e8] text-[#2a2a28] border border-[#f3f0e8]'
                              : 'bg-transparent text-[#f3f0e8] border border-[#f3f0e8]/35 hover:border-bubblegum hover:text-bubblegum'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <label className="flex flex-col gap-[8px]">
                  <span className="text-[11px] font-bold uppercase tracking-[0.03em] text-[#e9e5dc]/75">
                    {copy.contact.messageLabel}
                  </span>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder={copy.contact.messagePlaceholder}
                    className="w-full resize-none bg-transparent border-0 border-b border-[#f3f0e8]/35 focus:border-bubblegum py-[10px] text-[15px] font-sans text-[#f3f0e8] placeholder:text-[#e9e5dc]/35 focus:outline-none transition-colors duration-150 rounded-none leading-[1.5]"
                  />
                </label>

                {error && (
                  <p role="alert" className="m-0 text-[12.5px] font-medium text-bubblegum">
                    {error}
                  </p>
                )}

                <div className="pt-[6px] flex items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="h-[42px] px-7 rounded-full bg-[#f3f0e8] text-[#2a2a28] text-[12px] font-bold uppercase tracking-[0.03em] hover:bg-bubblegum hover:text-white transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bubblegum"
                  >
                    {copy.contact.submitLabel}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}