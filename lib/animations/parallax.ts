/**
 * Parallax Animation Utility
 * Creates parallax effects for elements on scroll
 */

import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap-config';

export const createParallax = (
  element: HTMLElement | null,
  options?: {
    speed?: number;
    direction?: 'up' | 'down';
    start?: string;
    end?: string;
  }
) => {
  if (!element || typeof window === 'undefined' || prefersReducedMotion()) return null;

  const {
    speed = 0.5,
    direction = 'up',
    start = 'top bottom',
    end = 'bottom top',
  } = options || {};

  const multiplier = direction === 'up' ? -speed : speed;

  return gsap.to(element, {
    y: `${multiplier * 100}%`,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      start,
      end,
      scrub: true,
    },
  });
};

export const createParallaxScale = (
  element: HTMLElement | null,
  options?: {
    scale?: number;
    start?: string;
    end?: string;
  }
) => {
  if (!element || typeof window === 'undefined' || prefersReducedMotion()) return null;

  const {
    scale = 1.2,
    start = 'top bottom',
    end = 'bottom top',
  } = options || {};

  return gsap.to(element, {
    scale,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      start,
      end,
      scrub: true,
    },
  });
};

