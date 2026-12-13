import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './deviceGuards';

gsap.registerPlugin(ScrollTrigger);

export function initSiteAnimations(): void {
  if (prefersReducedMotion()) return;

  // 1. Short entrance (< 1s) for hero headline and CTAs without hiding LCP text at opacity 0
  const heroTargets = document.querySelectorAll('[data-hero-enter]');
  if (heroTargets.length > 0) {
    gsap.fromTo(
      heroTargets,
      { y: 12 },
      {
        y: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform',
      },
    );
  }

  // 2. Self-drawing orange and indigo arc section divider on scroll
  document.querySelectorAll('[data-arc-divider]').forEach((svg) => {
    const paths = svg.querySelectorAll<SVGGeometryElement>('path[data-draw-arc]');
    paths.forEach((path, idx) => {
      const length = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 1500;
      path.style.strokeDasharray = String(length);
      path.style.strokeDashoffset = String(length);

      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 0.95,
        delay: idx * 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: svg,
          start: 'top 88%',
          once: true,
        },
      });
    });
  });
}
