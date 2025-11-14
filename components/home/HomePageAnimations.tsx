'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, ScrollToPlugin, prefersReducedMotion } from '@/lib/animations/gsap-config';

export const HomePageAnimations: React.FC = () => {
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) return;

    // Store button handlers for cleanup
    const buttonHandlers: Array<{ button: HTMLElement; handlers: { move: (e: MouseEvent) => void; leave: () => void } }> = [];

    // Wait for DOM to be ready
    const initAnimations = () => {
      // Hero Section Animations
      const heroSection = document.querySelector('section:first-of-type');
      const heroTitle = document.querySelector('.hero-title');
      const heroSubtitle = document.querySelector('.hero-subtitle');
      const heroButtons = document.querySelectorAll('.hero-cta');
      const heroImage = document.querySelector('.hero-bg-image');
      const scrollIndicator = document.querySelector('.scroll-indicator-line');
      const scrollIndicatorContainer = document.querySelector('.scroll-indicator');

      if (heroSection && !hasAnimated.current) {
        hasAnimated.current = true;

        // Set initial states
        if (heroTitle) {
          gsap.set(heroTitle, { opacity: 0, y: 50 });
        }
        if (heroSubtitle) {
          gsap.set(heroSubtitle, { opacity: 0, y: 30 });
        }
        if (heroButtons.length > 0) {
          gsap.set(heroButtons, { opacity: 0, scale: 0.9 });
        }
        if (scrollIndicator) {
          gsap.set(scrollIndicator, { scaleY: 0, transformOrigin: 'top' });
        }
        if (scrollIndicatorContainer) {
          gsap.set(scrollIndicatorContainer, { opacity: 0 });
        }

        // Hero fade-in timeline
        const heroTimeline = gsap.timeline({ delay: 0.3 });

        if (heroTitle) {
          heroTimeline.to(heroTitle, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
          });
        }

        if (heroSubtitle) {
          heroTimeline.to(
            heroSubtitle,
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
            },
            '-=0.5'
          );
        }

        if (heroButtons.length > 0) {
          heroTimeline.to(
            heroButtons,
            {
              opacity: 1,
              scale: 1,
              duration: 0.6,
              ease: 'back.out(1.7)',
              stagger: 0.1,
            },
            '-=0.4'
          );
        }

        if (scrollIndicatorContainer) {
          heroTimeline.to(
            scrollIndicatorContainer,
            {
              opacity: 1,
              duration: 0.5,
            },
            '-=0.3'
          );
        }

        if (scrollIndicator) {
          heroTimeline.to(
            scrollIndicator,
            {
              scaleY: 1,
              duration: 1.2,
              ease: 'power2.out',
            },
            '-=0.8'
          );
        }

        // Parallax effect on hero background
        if (heroImage && heroSection) {
          gsap.to(heroImage, {
            y: '15%',
            ease: 'none',
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: 'bottom top',
              scrub: 1,
            },
          });
        }

        // Smooth scroll on scroll indicator click
        if (scrollIndicatorContainer) {
          scrollIndicatorContainer.addEventListener('click', () => {
            const nextSection = heroSection?.nextElementSibling;
            if (nextSection) {
              gsap.to(window, {
                duration: 1.5,
                scrollTo: {
                  y: nextSection,
                  offsetY: 100,
                },
                ease: 'power3.inOut',
              });
            }
          });
        }
      }

      // Scroll-triggered section reveals (complementing AOS, not replacing)
      // First, ensure all sections are visible
      const sections = document.querySelectorAll('section:not(:first-of-type)');
      
      sections.forEach((section) => {
        // Ensure section is visible
        gsap.set(section, { opacity: 1, visibility: 'visible' });
        
        const heading = section.querySelector('h2');
        if (heading && !heading.hasAttribute('data-gsap-animated')) {
          heading.setAttribute('data-gsap-animated', 'true');
          
          // Ensure heading is visible by default
          gsap.set(heading, { opacity: 1, y: 0, visibility: 'visible' });
          
          // Check if already in viewport - if so, skip animation
          const rect = heading.getBoundingClientRect();
          const isInViewport = rect.top < window.innerHeight * 0.9 && rect.bottom > 0;
          
          if (!isInViewport) {
            // Temporarily set to hidden for animation
            gsap.set(heading, { opacity: 0, y: 40 });
            
            // Animate in on scroll
            ScrollTrigger.create({
              trigger: heading,
              start: 'top 85%',
              once: true,
              onEnter: () => {
                gsap.to(heading, { 
                  opacity: 1, 
                  y: 0, 
                  duration: 0.8, 
                  ease: 'power2.out' 
                });
              },
              onEnterBack: () => {
                gsap.to(heading, { 
                  opacity: 1, 
                  y: 0, 
                  duration: 0.8, 
                  ease: 'power2.out' 
                });
              },
            });
          }
        }
      });

      // Stagger animations for card grids (only if not already animated by AOS)
      const cardSelectors = [
        { grid: '.grid', cards: '.usp-card' },
        { grid: '.swiper-wrapper', cards: '.swiper-slide' },
        { grid: '.grid', cards: '.gallery-item' },
        { grid: '.grid', cards: '.step' },
      ];

      cardSelectors.forEach(({ grid: gridSelector, cards: cardSelector }) => {
        const cardGrids = document.querySelectorAll(gridSelector);
        
        cardGrids.forEach((grid) => {
          const cards = grid.querySelectorAll(cardSelector);
          if (cards.length > 0 && !grid.hasAttribute('data-gsap-animated')) {
            grid.setAttribute('data-gsap-animated', 'true');
            
            // Ensure cards are visible by default
            gsap.set(cards, { opacity: 1, y: 0, visibility: 'visible' });
            
            // Check if grid is already in viewport
            const rect = grid.getBoundingClientRect();
            const isInViewport = rect.top < window.innerHeight * 0.8 && rect.bottom > 0;
            
            if (!isInViewport) {
              // Temporarily set to hidden for animation
              gsap.set(cards, { opacity: 0, y: 60 });
              
              // Animate in on scroll
              ScrollTrigger.create({
                trigger: grid,
                start: 'top 80%',
                once: true,
                onEnter: () => {
                  gsap.to(cards, { 
                    opacity: 1, 
                    y: 0, 
                    duration: 0.8, 
                    ease: 'power3.out',
                    stagger: 0.15 
                  });
                },
                onEnterBack: () => {
                  gsap.to(cards, { 
                    opacity: 1, 
                    y: 0, 
                    duration: 0.8, 
                    ease: 'power3.out',
                    stagger: 0.15 
                  });
                },
              });
            }
          }
        });
      });

      // Magnetic button effect for CTA buttons (stored in outer scope for cleanup)
      const ctaButtons = document.querySelectorAll('.hero-cta, .cta-content-wrapper button, .cta-content-wrapper a');
      
      ctaButtons.forEach((button) => {
        if (!(button instanceof HTMLElement)) return;

        const handleMouseMove = (e: MouseEvent) => {
          const rect = button.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;

          gsap.to(button, {
            x: x * 0.2,
            y: y * 0.2,
            duration: 0.5,
            ease: 'power2.out',
          });
        };

        const handleMouseLeave = () => {
          gsap.to(button, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: 'power2.out',
          });
        };

        button.addEventListener('mousemove', handleMouseMove);
        button.addEventListener('mouseleave', handleMouseLeave);
        
        buttonHandlers.push({ button, handlers: { move: handleMouseMove, leave: handleMouseLeave } });
      });

      // Text reveal animation for section descriptions
      const sectionDescriptions = document.querySelectorAll('section p:not(.hero-subtitle)');
      sectionDescriptions.forEach((desc) => {
        if (!desc.hasAttribute('data-gsap-animated')) {
          desc.setAttribute('data-gsap-animated', 'true');
          
          // Ensure description is visible by default
          gsap.set(desc, { opacity: 1, y: 0, visibility: 'visible' });
          
          // Check if already in viewport
          const rect = desc.getBoundingClientRect();
          const isInViewport = rect.top < window.innerHeight * 0.9 && rect.bottom > 0;
          
          if (!isInViewport) {
            // Temporarily set to hidden for animation
            gsap.set(desc, { opacity: 0, y: 20 });
            
            // Animate in on scroll
            ScrollTrigger.create({
              trigger: desc,
              start: 'top 90%',
              once: true,
              onEnter: () => {
                gsap.to(desc, { 
                  opacity: 1, 
                  y: 0, 
                  duration: 0.6, 
                  ease: 'power2.out' 
                });
              },
              onEnterBack: () => {
                gsap.to(desc, { 
                  opacity: 1, 
                  y: 0, 
                  duration: 0.6, 
                  ease: 'power2.out' 
                });
              },
            });
          }
        }
      });

          // Smooth scroll indicator pulse animation
          if (scrollIndicator) {
            gsap.to(scrollIndicator, {
              scaleY: 0.3,
              duration: 1,
              repeat: -1,
              yoyo: true,
              ease: 'power1.inOut',
            });
          }

      // Refresh ScrollTrigger after all animations are set up
      ScrollTrigger.refresh();
    };

    // Initialize after DOM is ready - use multiple strategies
    let loadHandler: (() => void) | null = null;
    let timer: NodeJS.Timeout | null = null;
    let domCheckTimer: NodeJS.Timeout | null = null;

    const runInit = () => {
      // Check if elements exist before initializing
      const heroTitle = document.querySelector('.hero-title');
      if (heroTitle || document.readyState === 'complete') {
        initAnimations();
      } else {
        // Keep checking until elements are available
        domCheckTimer = setTimeout(runInit, 100);
      }
    };

    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      // DOM is ready, but wait a bit for React to render
      timer = setTimeout(runInit, 100);
    } else {
      loadHandler = runInit;
      window.addEventListener('load', loadHandler);
      timer = setTimeout(runInit, 500);
      // Also try after a short delay
      domCheckTimer = setTimeout(runInit, 1000);
    }

    return () => {
      // Cleanup ScrollTriggers
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      
      // Cleanup button event listeners
      buttonHandlers.forEach(({ button, handlers }) => {
        button.removeEventListener('mousemove', handlers.move);
        button.removeEventListener('mouseleave', handlers.leave);
      });
      
      // Cleanup load handler and timers
      if (loadHandler) {
        window.removeEventListener('load', loadHandler);
      }
      if (timer) {
        clearTimeout(timer);
      }
      if (domCheckTimer) {
        clearTimeout(domCheckTimer);
      }
    };
  }, []);

  return null; // This component doesn't render anything
};

