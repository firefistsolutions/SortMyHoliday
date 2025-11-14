/**
 * Text Reveal Animation Utility
 * Creates split text reveal animations using GSAP
 */

import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap-config';

export const animateTextReveal = (
  element: HTMLElement | null,
  options?: {
    delay?: number;
    duration?: number;
    stagger?: number;
    direction?: 'up' | 'down' | 'left' | 'right';
  }
) => {
  if (!element || typeof window === 'undefined' || prefersReducedMotion()) return;

  const {
    delay = 0,
    duration = 0.8,
    stagger = 0.05,
    direction = 'up',
  } = options || {};

  // Split text into words and wrap each word
  const text = element.textContent || '';
  const words = text.split(' ');
  
  // Clear element and create word spans
  element.innerHTML = words
    .map((word) => `<span class="text-reveal-word" style="display: inline-block; overflow: hidden;"><span style="display: inline-block;">${word}</span></span>`)
    .join(' ');

  const wordSpans = element.querySelectorAll('.text-reveal-word > span');

  // Set initial state based on direction
  const initialProps: { [key: string]: any } = {
    opacity: 0,
  };

  switch (direction) {
    case 'up':
      initialProps.y = 50;
      break;
    case 'down':
      initialProps.y = -50;
      break;
    case 'left':
      initialProps.x = 50;
      break;
    case 'right':
      initialProps.x = -50;
      break;
  }

  gsap.set(wordSpans, initialProps);

  // Animate on scroll
  ScrollTrigger.create({
    trigger: element,
    start: 'top 85%',
    once: true,
    onEnter: () => {
      gsap.to(wordSpans, {
        opacity: 1,
        x: 0,
        y: 0,
        duration,
        ease: 'power3.out',
        stagger,
        delay,
      });
    },
  });
};

export const animateTextRevealImmediate = (
  element: HTMLElement | null,
  options?: {
    delay?: number;
    duration?: number;
    stagger?: number;
    direction?: 'up' | 'down' | 'left' | 'right';
  }
) => {
  if (!element || typeof window === 'undefined' || prefersReducedMotion()) return;

  const {
    delay = 0,
    duration = 0.8,
    stagger = 0.05,
    direction = 'up',
  } = options || {};

  // Split text into words and wrap each word
  const text = element.textContent || '';
  const words = text.split(' ');
  
  // Clear element and create word spans
  element.innerHTML = words
    .map((word) => `<span class="text-reveal-word" style="display: inline-block; overflow: hidden;"><span style="display: inline-block;">${word}</span></span>`)
    .join(' ');

  const wordSpans = element.querySelectorAll('.text-reveal-word > span');

  // Set initial state based on direction
  const initialProps: { [key: string]: any } = {
    opacity: 0,
  };

  switch (direction) {
    case 'up':
      initialProps.y = 50;
      break;
    case 'down':
      initialProps.y = -50;
      break;
    case 'left':
      initialProps.x = 50;
      break;
    case 'right':
      initialProps.x = -50;
      break;
  }

  gsap.set(wordSpans, initialProps);

  // Animate immediately
  gsap.to(wordSpans, {
    opacity: 1,
    x: 0,
    y: 0,
    duration,
    ease: 'power3.out',
    stagger,
    delay,
  });
};

