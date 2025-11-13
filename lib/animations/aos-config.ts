/**
 * AOS (Animate On Scroll) Configuration
 */

import AOS from 'aos';

export const initAOS = () => {
  if (typeof window === 'undefined') return;

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 100,
    delay: 0,
    anchorPlacement: 'top-bottom',
    disable: prefersReducedMotion, // Disable if user prefers reduced motion
  });
};

export const refreshAOS = () => {
  if (typeof window === 'undefined') return;
  AOS.refresh();
};

export default AOS;

