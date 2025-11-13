/**
 * Smooth scroll utility using GSAP ScrollToPlugin
 */

import { gsap } from '@/lib/animations/gsap-config';

export const smoothScrollTo = (
  target: string | HTMLElement,
  offsetY: number = 80
) => {
  if (typeof window === 'undefined') return;

  gsap.to(window, {
    duration: 1.5,
    scrollTo: {
      y: target,
      offsetY,
      autoKill: true,
    },
    ease: 'power3.inOut',
  });
};

