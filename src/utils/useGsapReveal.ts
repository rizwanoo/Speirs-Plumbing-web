import {useEffect, type RefObject} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useGsapPageAnimations(containerRef: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Hero stagger entrance (immediate, never waits on scroll)
      const heroItems = root.querySelectorAll('[data-hero-animate]');
      if (heroItems.length > 0) {
        gsap.from(heroItems, {
          y: 24,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      // Subtle parallax on hero background image (position/transform only — zero color filters)
      const heroParallax = root.querySelector('[data-hero-parallax]');
      if (heroParallax) {
        gsap.to(heroParallax, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: heroParallax.parentElement,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Scroll-triggered editorial reveals
      const revealEls = root.querySelectorAll('[data-reveal]');
      revealEls.forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Horizontal scroll-linked image sequence
      const horizWrap = root.querySelector('[data-horizontal-wrap]');
      const horizTrack = root.querySelector('[data-horizontal-track]') as HTMLElement | null;
      if (horizWrap && horizTrack && window.innerWidth >= 1024) {
        const scrollDistance = Math.max(0, horizTrack.scrollWidth - horizWrap.clientWidth);
        if (scrollDistance > 40) {
          gsap.to(horizTrack, {
            x: -scrollDistance,
            ease: 'none',
            scrollTrigger: {
              trigger: horizWrap,
              start: 'top 22%',
              end: () => `+=${Math.min(scrollDistance * 0.9, 900)}`,
              scrub: 0.8,
            },
          });
        }
      }
    }, root);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
