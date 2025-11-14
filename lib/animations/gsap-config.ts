/**
 * GSAP Configuration and Setup
 * Initializes GSAP with plugins and global settings
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
}

// Global GSAP configuration
gsap.config({
  force3D: true,
  nullTargetWarn: false,
});

// Default animation settings
gsap.defaults({
  ease: 'power3.out',
  duration: 0.6,
});

// Check for reduced motion preference
export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Disable animations if user prefers reduced motion
if (typeof window !== 'undefined' && prefersReducedMotion()) {
  gsap.globalTimeline.timeScale(0.01);
}

export { gsap, ScrollTrigger, ScrollToPlugin, prefersReducedMotion };

