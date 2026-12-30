import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import type { MenuActionKey } from '../types';

type Lang = 'en' | 'fr' | 'ar';

interface PricingSectionProps {
  lang: Lang;
  onContact: (section: MenuActionKey) => void;
  reducedMotion: boolean;
}

// Placeholder prices in TND: set your real ones here
const PRICES = ['800', '1500', '2300'];

const COPY = {
  en: {
    eyebrow: 'Pricing',
    title: 'Three ways to start.',
    note: 'Starting prices. You get a fixed quote after the discovery call.',
    from: 'From',
    currency: 'TND',
    cta: 'Start a conversation',
    plans: [
      { name: 'Standard', fit: 'One page that gets you found and contacted.', items: ['One-page website', 'Mobile-first design', 'WhatsApp contact button', 'Basic SEO setup'] },
      { name: 'Pro', fit: 'A full site for an established brand.', items: ['Up to 5 pages', 'Mobile-first design', 'Custom art direction', 'English, French and Arabic (RTL)', 'Admin dashboard', 'Cash on delivery order form', 'Professional SEO setup'] },
      { name: 'Premium', fit: 'A complete online shop with an AI assistant.', items: ['Up to 5 pages', 'Mobile-first design', 'Custom art direction', 'English, French and Arabic (RTL)', 'Admin dashboard', 'Cash on delivery order form', 'Professional SEO setup', 'AI assistant'] },
    ],
  },
  fr: {
    eyebrow: 'Tarifs',
    title: 'Trois façons de commencer.',
    note: 'Prix de départ. Vous recevez un devis fixe après l’appel de découverte.',
    from: 'À partir de',
    currency: 'TND',
    cta: 'Discutons-en',
    plans: [
      { name: 'Standard', fit: 'Une page pour être trouvé et contacté.', items: ['Site d’une page', 'Design pensé pour mobile', 'Bouton de contact WhatsApp', 'Référencement de base'] },
      { name: 'Pro', fit: 'Un site complet pour une marque établie.', items: ['Jusqu’à 5 pages', 'Design pensé pour mobile', 'Direction artistique sur mesure', 'Anglais, français et arabe (RTL)', 'Tableau de bord administrateur', 'Formulaire de commande à paiement à la livraison', 'Référencement professionnel'] },
      { name: 'Premium', fit: 'Une boutique en ligne complète avec un assistant IA.', items: ['Jusqu’à 5 pages', 'Design pensé pour mobile', 'Direction artistique sur mesure', 'Anglais, français et arabe (RTL)', 'Tableau de bord administrateur', 'Formulaire de commande à paiement à la livraison', 'Référencement professionnel', 'Assistant IA'] },
    ],
  },
  ar: {
    eyebrow: 'الأسعار',
    title: 'ثلاث طرق للبداية.',
    note: 'أسعار ابتدائية. تحصل على عرض سعر ثابت بعد مكالمة التعارف.',
    from: 'ابتداءً من',
    currency: 'د.ت',
    cta: 'تحدّث معنا',
    plans: [
      { name: 'القياسية', fit: 'صفحة واحدة ليجدك الناس ويتواصلوا معك.', items: ['موقع من صفحة واحدة', 'تصميم مخصص للهاتف أولاً', 'زر تواصل عبر واتساب', 'إعداد أساسي لمحركات البحث'] },
      { name: 'الاحترافية', fit: 'موقع كامل لعلامة تجارية قائمة.', items: ['حتى 5 صفحات', 'تصميم مخصص للهاتف أولاً', 'إخراج فني خاص', 'العربية والفرنسية والإنجليزية', 'لوحة تحكم للإدارة', 'نموذج طلب مع الدفع عند الاستلام', 'إعداد احترافي لمحركات البحث'] },
      { name: 'المميزة', fit: 'متجر إلكتروني كامل مع مساعد ذكي.', items: ['حتى 5 صفحات', 'تصميم مخصص للهاتف أولاً', 'إخراج فني خاص', 'العربية والفرنسية والإنجليزية', 'لوحة تحكم للإدارة', 'نموذج طلب مع الدفع عند الاستلام', 'إعداد احترافي لمحركات البحث', 'مساعد ذكي'] },
    ],
  },
};
export function PricingSection({ lang, onContact, reducedMotion }: PricingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const copy = COPY[lang];

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;
      gsap.from(sectionRef.current.querySelectorAll('[data-price-col]'), {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="pricing"
      aria-labelledby="pricing-heading"
      className="w-full px-[10px] sm:px-[14px] lg:px-[16px] py-[64px] sm:py-[88px] lg:py-[104px]"
    >
      <p className="m-0 font-serif text-ink leading-[1.08]" style={{ fontSize: 'clamp(1.2rem, 1.75vw, 1.72rem)' }}>
        {copy.eyebrow}
      </p>
      <h2
        id="pricing-heading"
        className="m-0 mt-[8px] font-sans font-semibold text-ink tracking-[-0.042em] rtl:tracking-normal leading-[0.95] rtl:leading-[1.25]"
        style={{ fontSize: 'clamp(2.1rem, 3.85vw, 3.7rem)' }}
      >
        {copy.title}
      </h2>
      <p className="m-0 mt-[16px] font-sans font-medium text-ink-muted text-[14px]">{copy.note}</p>

      <div className="mt-[40px] sm:mt-[56px] grid grid-cols-1 lg:grid-cols-3 gap-[16px]">
        {copy.plans.map((plan, i) => {
          const featured = i === 1;
          const muted = featured ? 'text-white/70' : 'text-ink-muted';
          const rule = featured ? 'border-white/35' : 'border-ink/70';

          return (
            <article
              key={i}
              data-price-col
              className={`flex flex-col rounded-[6px] p-[20px] sm:p-[24px] ${
                featured ? 'bg-ink text-white' : `text-ink border-t border-dashed ${rule}`
              }`}
            >
              <h3 className="m-0 font-serif font-normal text-[1.58rem] leading-[1.1]">{plan.name}</h3>
              <p className={`m-0 mt-[8px] font-sans font-medium text-[13px] ${muted}`}>{plan.fit}</p>

              <p className="m-0 mt-[32px] flex flex-wrap items-baseline gap-x-[8px]">
                <span className={`font-sans text-[13px] ${muted}`}>{copy.from}</span>
                <span className="font-sans font-semibold tabular-nums tracking-[-0.04em] leading-none text-[clamp(2.4rem,4vw,3.6rem)]">
                  {PRICES[i]}
                </span>
                <span className="font-sans font-semibold text-[14px]">{copy.currency}</span>
              </p>

              <ul className="list-none m-0 p-0 mt-[28px] mb-[32px]">
                {plan.items.map((item) => (
                  <li key={item} className={`border-t border-dashed ${rule} py-[12px] font-sans font-medium text-[13.5px]`}>
                    {item}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onContact('contact')}
                className={`mt-auto w-full rounded-full border py-[12px] font-sans font-semibold text-[13px] cursor-pointer transition duration-150 ease-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${
                  featured
                    ? 'bg-white text-ink border-white hover:bg-white/85'
                    : 'border-ink text-ink hover:bg-ink hover:text-white'
                }`}
              >
                {copy.cta}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}