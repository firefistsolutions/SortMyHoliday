/**
 * Counter animation utility using GSAP
 */

import { gsap, ScrollTrigger } from '@/lib/animations/gsap-config';

export const animateCounter = (
  element: HTMLElement,
  target: number,
  duration: number = 2
) => {
  if (typeof window === 'undefined') return;

  gsap.to(element, {
    innerText: target,
    duration,
    ease: 'power1.out',
    snap: { innerText: 1 },
    scrollTrigger: {
      trigger: element,
      start: 'top 80%',
      once: true,
    },
  });
};

