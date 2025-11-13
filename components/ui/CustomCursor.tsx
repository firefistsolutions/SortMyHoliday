'use client';

import React, { useEffect, useState } from 'react';
import { gsap } from '@/lib/animations/gsap-config';

export const CustomCursor: React.FC = () => {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // Only show custom cursor on desktop
    const checkDesktop = () => {
      const desktop = window.innerWidth >= 1024 && !window.matchMedia('(pointer: coarse)').matches;
      setIsDesktop(desktop);
      
      if (desktop) {
        document.documentElement.classList.add('custom-cursor-active');
      } else {
        document.documentElement.classList.remove('custom-cursor-active');
      }
    };

    checkDesktop();
    window.addEventListener('resize', checkDesktop);

    return () => {
      window.removeEventListener('resize', checkDesktop);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    const cursorDot = document.querySelector('.cursor-dot') as HTMLElement;
    const cursorOutline = document.querySelector('.cursor-outline') as HTMLElement;

    if (!cursorDot || !cursorOutline) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    // Smooth cursor follow with GSAP
    const updateCursor = () => {
      const speed = 0.15;
      cursorX += (mouseX - cursorX) * speed;
      cursorY += (mouseY - cursorY) * speed;

      gsap.set(cursorDot, { 
        x: mouseX - 4, 
        y: mouseY - 4 
      });
      gsap.set(cursorOutline, { 
        x: cursorX - 20, 
        y: cursorY - 20 
      });

      requestAnimationFrame(updateCursor);
    };

    document.addEventListener('mousemove', handleMouseMove);
    updateCursor();

    // Cursor interactions
    const interactiveElements = document.querySelectorAll('a, button, [role="button"]');
    
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        gsap.to(cursorOutline, { scale: 1.5, duration: 0.3 });
      });

      el.addEventListener('mouseleave', () => {
        gsap.to(cursorOutline, { scale: 1, duration: 0.3 });
      });
    });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isDesktop]);

  if (!isDesktop) return null;

  return (
    <div className="custom-cursor fixed top-0 left-0 z-[9999] pointer-events-none">
      <div className="cursor-dot w-2 h-2 bg-[var(--accent-orange)] rounded-full absolute top-0 left-0" />
      <div className="cursor-outline w-10 h-10 border-2 border-[var(--accent-orange)] rounded-full absolute top-0 left-0 opacity-50" />
    </div>
  );
};

