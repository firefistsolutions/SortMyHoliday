'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/animations/gsap-config';
import { animateTextReveal } from '@/lib/animations/text-reveal';
import { createParallax } from '@/lib/animations/parallax';

interface PageAnimationsProps {
  enableTextReveal?: boolean;
  enableParallax?: boolean;
  parallaxSelector?: string;
}

export const PageAnimations: React.FC<PageAnimationsProps> = ({
  enableTextReveal = true,
  enableParallax = true,
  parallaxSelector = '.parallax-bg',
}) => {
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) return;

    // Use a timeout to ensure DOM is fully rendered
    const timer = setTimeout(() => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;

    // Text reveal animations for main headings
    if (enableTextReveal) {
      const headings = document.querySelectorAll('h1, h2.text-reveal');
      headings.forEach((heading) => {
        if (!heading.hasAttribute('data-text-reveal')) {
          heading.setAttribute('data-text-reveal', 'true');
          animateTextReveal(heading as HTMLElement);
        }
      });
    }

    // Parallax effects for background images
    if (enableParallax) {
      const parallaxElements = document.querySelectorAll(parallaxSelector);
      parallaxElements.forEach((element) => {
        if (!element.hasAttribute('data-parallax')) {
          element.setAttribute('data-parallax', 'true');
          createParallax(element as HTMLElement, { speed: 0.5 });
        }
      });
    }

    // Scroll-triggered fade-in for sections
    const sections = document.querySelectorAll('section:not(:first-of-type)');
    sections.forEach((section) => {
      if (!section.hasAttribute('data-section-animated')) {
        section.setAttribute('data-section-animated', 'true');

        // Always ensure sections are visible by default
        gsap.set(section, { opacity: 1, visibility: 'visible', y: 0 });

        const rect = section.getBoundingClientRect();
        const isInViewport = rect.top < window.innerHeight * 0.9 && rect.bottom > 0;

        // Only animate if section is not in viewport
        if (!isInViewport) {
          // Temporarily hide for animation
          gsap.set(section, { opacity: 0, y: 40 });

          ScrollTrigger.create({
            trigger: section,
            start: 'top 85%',
            once: true,
            onEnter: () => {
              gsap.to(section, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power2.out',
              });
            },
            onEnterBack: () => {
              // Ensure visibility when scrolling back up
              gsap.set(section, { opacity: 1, y: 0 });
            },
          });
        } else {
          // Section is already in viewport, ensure it's visible
          gsap.set(section, { opacity: 1, visibility: 'visible', y: 0 });
        }
      }
    });

      ScrollTrigger.refresh();

      // Fallback: Ensure all sections are visible after a delay
      setTimeout(() => {
        const allSections = document.querySelectorAll('section');
        allSections.forEach((section) => {
          gsap.set(section, { opacity: 1, visibility: 'visible', y: 0 });
        });
      }, 1000);
    }, 100);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((trigger) => {
        const triggerElement = trigger.vars.trigger;
        if (triggerElement && typeof triggerElement === 'object' && 'hasAttribute' in triggerElement) {
          const element = triggerElement as Element;
          if (element.hasAttribute('data-section-animated')) {
            trigger.kill();
          }
        }
      });
      hasAnimated.current = false;
    };
  }, [enableTextReveal, enableParallax, parallaxSelector]);

  return null;
};

