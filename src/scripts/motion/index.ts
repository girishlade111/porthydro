import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeCleanup: (() => void) | null = null;

export function initMotion(): void {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }

  const mm = gsap.matchMedia();

  mm.add(
    {
      reduceMotion: '(prefers-reduced-motion: reduce)',
      isDesktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
      isMobile: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
      finePointer: '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    },
    (context) => {
      const { reduceMotion, isDesktop, isMobile, finePointer } = context.conditions ?? {};
      const cleanups: Array<() => void> = [];

      if (reduceMotion) {
        return;
      }

      // 01. Hero Coordinated Entrance
      const heroRoot = document.querySelector<HTMLElement>('[data-hero-root]');
      if (heroRoot) {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out', duration: 0.72 },
        });
        const eyebrow = heroRoot.querySelector('[data-hero-eyebrow]');
        const lines = heroRoot.querySelectorAll('[data-hero-line]');
        const sub = heroRoot.querySelector('[data-hero-sub]');
        const ctas = heroRoot.querySelector('[data-hero-cta]');
        const art = heroRoot.querySelector('[data-hero-art]');
        const meta = heroRoot.querySelector('[data-hero-meta]');

        if (eyebrow) tl.from(eyebrow, { y: 14, opacity: 0, duration: 0.45 }, 0);
        if (lines.length) {
          tl.from(
            lines,
            { y: isMobile ? 16 : 26, opacity: 0, stagger: 0.08, duration: 0.68 },
            0.06,
          );
        }
        if (sub) tl.from(sub, { y: 16, opacity: 0, duration: 0.55 }, 0.22);
        if (ctas) tl.from(ctas, { y: 14, opacity: 0, duration: 0.5 }, 0.3);
        if (art) {
          tl.from(
            art,
            {
              y: isMobile ? 14 : 24,
              opacity: 0,
              clipPath: 'inset(6% 0% 0% 0%)',
              duration: 0.8,
            },
            0.16,
          );
        }
        if (meta) tl.from(meta, { y: 10, opacity: 0, duration: 0.45 }, 0.36);
      }

      // 02. Editorial Scroll Reveals (16-32px subtle movement)
      const revealEls = gsap.utils.toArray<HTMLElement>('[data-reveal="up"]');
      revealEls.forEach((el) => {
        gsap.from(el, {
          y: isMobile ? 16 : 26,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 89%',
            once: true,
          },
        });
      });

      // 03. Project & Cover Frame Clip Reveal
      const imageReveals = gsap.utils.toArray<HTMLElement>('[data-reveal="image"]');
      imageReveals.forEach((el) => {
        gsap.from(el, {
          clipPath: 'inset(8% 0% 0% 0%)',
          opacity: 0,
          y: 18,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'clipPath,transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // 04. Selective Editorial Divider Reveal
      const dividers = gsap.utils.toArray<HTMLElement>('[data-reveal="divider"]');
      dividers.forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        });
      });

      // 05. Restrained Desktop Parallax
      if (isDesktop) {
        const parallaxEls = gsap.utils.toArray<HTMLElement>('[data-parallax]');
        parallaxEls.forEach((el) => {
          const shift = Number(el.dataset.parallax || 18);
          gsap.to(el, {
            y: -shift,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          });
        });

        // 06. Process Step Stagger
        const processGrid = document.querySelector<HTMLElement>('[data-process-list]');
        if (processGrid) {
          const items = processGrid.querySelectorAll('[data-process-item]');
          if (items.length) {
            gsap.from(items, {
              y: 20,
              opacity: 0,
              stagger: 0.06,
              duration: 0.55,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: processGrid,
                start: 'top 84%',
                once: true,
              },
            });
          }
        }
      }

      // 07. Fine-pointer Magnetic Micro-shift (inner label only, hit target stays fixed)
      if (finePointer) {
        const magneticTargets = document.querySelectorAll<HTMLElement>('[data-magnetic]');
        magneticTargets.forEach((btn) => {
          const inner = btn.querySelector<HTMLElement>('[data-magnetic-inner]') || btn;
          const onMove = (e: PointerEvent) => {
            if (e.pointerType !== 'mouse') return;
            const rect = btn.getBoundingClientRect();
            const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
            const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
            gsap.to(inner, { x: dx, y: dy, duration: 0.25, ease: 'power2.out' });
          };
          const onLeave = () => {
            gsap.to(inner, { x: 0, y: 0, duration: 0.35, ease: 'power2.out' });
          };
          btn.addEventListener('pointermove', onMove);
          btn.addEventListener('pointerleave', onLeave);
          cleanups.push(() => {
            btn.removeEventListener('pointermove', onMove);
            btn.removeEventListener('pointerleave', onLeave);
          });
        });
      }

      // 08. Reading Progress Bar (ScaleX only)
      const progressBar = document.querySelector<HTMLElement>('[data-reading-progress]');
      const articleBody = document.querySelector<HTMLElement>('[data-article-body]');
      if (progressBar && articleBody) {
        gsap.set(progressBar, { scaleX: 0, transformOrigin: 'left center' });
        gsap.to(progressBar, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: articleBody,
            start: 'top top+=100',
            end: 'bottom bottom-=120',
            scrub: true,
          },
        });
      }

      return () => {
        cleanups.forEach((fn) => fn());
      };
    },
  );

  activeCleanup = () => {
    mm.revert();
  };
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMotion, { once: true });
  } else {
    initMotion();
  }

  document.addEventListener('astro:page-load', initMotion);
  document.addEventListener('astro:before-swap', () => {
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }
  });
}
