'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { gsap, prefersReducedMotion } from '@/lib/animations/gsap-config';

interface PageTransitionProps {
  children: React.ReactNode;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const prevPathnameRef = useRef<string>(pathname);

  useEffect(() => {
    if (!overlayRef.current || prefersReducedMotion()) return;

    const overlay = overlayRef.current;

    // Only animate if pathname changed
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;

      // Create transition animation
      const tl = gsap.timeline();
      
      tl.set(overlay, { scaleY: 0, transformOrigin: 'bottom', opacity: 1 })
        .to(overlay, {
          scaleY: 1,
          duration: 0.4,
          ease: 'power3.inOut',
        })
        .to(overlay, {
          scaleY: 0,
          transformOrigin: 'top',
          duration: 0.4,
          ease: 'power3.inOut',
          delay: 0.1,
        });
    } else {
      // Initial page load - fade in
      gsap.fromTo(
        overlay,
        { opacity: 1, scaleY: 1, transformOrigin: 'top' },
        {
          opacity: 0,
          scaleY: 0,
          duration: 0.5,
          ease: 'power3.inOut',
          delay: 0.2,
        }
      );
    }
  }, [pathname]);

  return (
    <>
      {children}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[9998] bg-[var(--primary-black)] pointer-events-none"
        style={{ transform: 'scaleY(0)', transformOrigin: 'bottom' }}
      />
    </>
  );
};

