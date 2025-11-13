'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from '@/lib/animations/gsap-config';

interface PageTransitionProps {
  children: React.ReactNode;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!overlayRef.current) return;

    const overlay = overlayRef.current;
    
    // Create transition animation
    const tl = gsap.timeline();
    
    tl.set(overlay, { scaleY: 0, transformOrigin: 'bottom' })
      .to(overlay, {
        scaleY: 1,
        duration: 0.5,
        ease: 'power4.inOut',
      })
      .to(overlay, {
        scaleY: 0,
        transformOrigin: 'top',
        duration: 0.5,
        ease: 'power4.inOut',
        delay: 0.3,
      });
  }, []);

  return (
    <>
      {children}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[9998] bg-[var(--primary-black)] pointer-events-none"
        style={{ transform: 'scaleY(0)' }}
      />
    </>
  );
};

