import { useRef } from 'react';
import { DisciplineIcons } from '../components/BrandMarks';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { PROJECT_MEDIA } from '../lib/translations';
import type { NavSectionKey, ProjectKey, TranslationContent } from '../types';

interface SelectedWorkSectionProps {
  copy: TranslationContent;
  onOpenProject?: (section: NavSectionKey) => void;
  reducedMotion: boolean;
}

type VisibleProjectKey = Exclude<ProjectKey, 'northline' | 'blendy'>;

const PROJECT_LINKS: Record<VisibleProjectKey, string> = {
  hiven: 'https://hiven-portfolio-site.pages.dev/',
  sinners: 'https://sinner-portfolio-site.pages.dev/',
  sahara: 'https://sahara-stitch-shop.pages.dev/',
};

const LAYOUT_CONFIG: Record<
  VisibleProjectKey,
  {
    frameClass: string;
    ringClass: string;
    parallaxSpeed: number;
    bgClass: string;
  }
> = {
  hiven: {
    frameClass: 'w-full',
    ringClass: 'ring-1 ring-ink/8',
    parallaxSpeed: 18,
    bgClass: 'bg-[#f4f0e6]',
  },
  sinners: {
    frameClass: 'w-full lg:w-[88%] lg:me-auto',
    ringClass: 'ring-1 ring-ink/8',
    parallaxSpeed: -16,
    bgClass: 'bg-[#c5ccd0]',
  },
  sahara: {
    frameClass: 'w-full',
    ringClass: 'ring-1 ring-ink/8',
    parallaxSpeed: 20,
    bgClass: 'bg-[#d0cdc4]',
  },
};

const VISIBLE_PROJECTS: VisibleProjectKey[] = ['sinners', 'sahara', 'hiven'];

export function SelectedWorkSection({
  copy,
  reducedMotion,
}: SelectedWorkSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;
      const root = sectionRef.current;

      // Masked header text + bottom-up clip-path curtain wipes for each project below the first
      const projectBlocks = root.querySelectorAll<HTMLElement>('[data-project-block]');
      projectBlocks.forEach((block) => {
        const textLines = block.querySelectorAll<HTMLElement>('[data-reveal-text]');
        const card = block.querySelector<HTMLElement>('[data-reveal-card]');
        const img = block.querySelector<HTMLElement>('[data-reveal-media]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: block,
            start: 'top 86%',
            once: true,
          },
        });

        if (textLines.length > 0) {
          tl.from(textLines, {
            yPercent: 110,
            opacity: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
          });
        }

        if (card) {
          tl.fromTo(
            card,
            {
              clipPath: 'inset(100% 0% 0% 0% round 6px)',
              y: 38,
              opacity: 0,
            },
            {
              clipPath: 'inset(0% 0% 0% 0% round 6px)',
              y: 0,
              opacity: 1,
              duration: 0.96,
              ease: 'power4.out',
              clearProps: 'clipPath,transform,opacity',
            },
            '-=0.45'
          );
        }

        if (img) {
          tl.from(
            img,
            {
              scale: 1.09,
              duration: 1.18,
              ease: 'power3.out',
              clearProps: 'transform',
            },
            '<0.04'
          );
        }
      });

      // Subtle desktop-only scrubbed parallax glide on each project preview frame
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const frames = root.querySelectorAll<HTMLElement>('[data-parallax-speed]');
        frames.forEach((frame) => {
          const speed = Number(frame.dataset.parallaxSpeed ?? '0');
          if (!speed) return;
          gsap.fromTo(
            frame,
            { y: speed * -0.7 },
            {
              y: speed * 0.7,
              ease: 'none',
              scrollTrigger: {
                trigger: frame,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.75,
              },
            }
          );
        });
      });

      ScrollTrigger.refresh();
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-labelledby="selected-work-heading"
      className="w-full px-[10px] sm:px-[14px] lg:px-[16px] pb-[96px] sm:pb-[132px] mt-[56px] sm:mt-[88px] lg:mt-[126px] xl:mt-[144px]"
    >
      {VISIBLE_PROJECTS.map((key, index) => {
        const project = copy.projects[key];
        const layout = LAYOUT_CONFIG[key];
        const isFirst = index === 0;
        const aspectClass = key === 'sahara' ? 'aspect-[1907/940]' : 'aspect-[1907/968]';

        return (
          <article
            key={key}
            className={isFirst ? '' : 'mt-[100px] sm:mt-[138px] lg:mt-[178px]'}
            data-project-block={isFirst ? undefined : ''}
          >
            <div className="grid grid-cols-1 lg:grid-cols-[22.5%_57.5%_20%] items-end gap-y-2 mb-[10px] sm:mb-[12px]">
              <div
                className={isFirst ? 'flex flex-col gap-[26px] sm:gap-[32px]' : 'overflow-hidden py-[2px]'}
                data-work-reveal={isFirst ? '' : undefined}
              >
                {isFirst && (
                  <h2
                    id="selected-work-heading"
                    className="m-0 font-sans font-semibold text-ink tracking-[-0.03em] leading-[1.05]"
                    style={{ fontSize: 'clamp(1.05rem, 1.45vw, 1.4rem)' }}
                  >
                    {copy.selectedWorkTitle}
                  </h2>
                )}
                <h3
                  data-reveal-text={isFirst ? undefined : ''}
                  className="m-0 font-sans font-bold uppercase tracking-[0.015em] text-[clamp(0.68rem,0.8vw,0.8rem)] text-ink leading-none"
                >
                  {project.label}
                </h3>
              </div>

              <div
                className={isFirst ? 'lg:pe-6' : 'lg:pe-6 overflow-hidden py-[2px]'}
                data-work-reveal={isFirst ? '' : undefined}
              >
                <p
                  data-reveal-text={isFirst ? undefined : ''}
                  className="m-0 font-serif text-[clamp(0.92rem,1.12vw,1.08rem)] leading-[1.22] tracking-[-0.012em] text-ink max-w-[460px]"
                >
                  {project.summary}
                </p>
              </div>

              <div
                className={
                  isFirst
                    ? 'flex lg:justify-end items-end'
                    : 'flex lg:justify-end items-end overflow-hidden py-[2px]'
                }
                data-work-reveal={isFirst ? '' : undefined}
              >
                <div data-reveal-text={isFirst ? undefined : ''}>
                  <DisciplineIcons
                    tooltips={copy.disciplineTooltips}
                    items={project.disciplines}
                  />
                </div>
              </div>
            </div>

            <div
              data-work-media={isFirst ? '' : undefined}
              data-parallax-speed={layout.parallaxSpeed}
              className={`${layout.frameClass} will-change-transform`}
            >
              <a
                href={PROJECT_LINKS[key]}
                data-reveal-card={isFirst ? undefined : ''}
                aria-label={`Visit the ${project.label} website`}
                className={`group relative block w-full ${aspectClass} overflow-hidden rounded-[6px] ${layout.bgClass} ${layout.ringClass} cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink`}
              >
                <img
                  data-reveal-media={isFirst ? undefined : ''}
                  src={PROJECT_MEDIA[key].src}
                  srcSet={PROJECT_MEDIA[key].srcSet}
                  sizes={
                    key === 'hiven' || key === 'sahara'
                      ? '100vw'
                      : '(max-width: 1023px) 100vw, 88vw'
                  }
                  width={PROJECT_MEDIA[key].width}
                  height={PROJECT_MEDIA[key].height}
                  alt={project.alt}
                  loading={index <= 1 ? 'eager' : 'lazy'}
                  fetchPriority={isFirst ? 'high' : 'auto'}
                  decoding={isFirst ? 'sync' : 'async'}
                  referrerPolicy="no-referrer"
                  className="block w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.018]"
                />
              </a>
            </div>
          </article>
        );
      })}
    </section>
  );
}