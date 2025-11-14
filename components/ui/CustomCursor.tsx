'use client';

import React, { useEffect, useState, useRef } from 'react';
import { gsap } from '@/lib/animations/gsap-config';

export const CustomCursor: React.FC = () => {
  const [isDesktop, setIsDesktop] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const cursorContainerRef = useRef<HTMLDivElement>(null);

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
    if (!isDesktop || !cursorContainerRef.current) return;

    const cursorDot = cursorContainerRef.current.querySelector('.cursor-dot') as HTMLElement;
    const cursorOutline = cursorContainerRef.current.querySelector('.cursor-outline') as HTMLElement;
    const cursorContainer = cursorContainerRef.current;

    if (!cursorDot || !cursorOutline) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseDown = () => {
      gsap.to(cursorOutline, { scale: 1.3, duration: 0.2 });
    };

    const handleMouseUp = () => {
      gsap.to(cursorOutline, { scale: 1, duration: 0.2 });
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Smooth cursor follow with GSAP
    const updateCursor = () => {
      const speed = 0.15;
      cursorX += (mouseX - cursorX) * speed;
      cursorY += (mouseY - cursorY) * speed;

      // Position the cursor container at mouse position (smooth for outline, instant for dot)
      gsap.set(cursorContainer, { 
        left: mouseX, 
        top: mouseY 
      });

      requestAnimationFrame(updateCursor);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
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
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isDesktop]);

  if (!isDesktop || !isVisible) return null;

  return (
    <div 
      ref={cursorContainerRef}
      id="cursor"
      className="custom-cursor fixed top-0 left-0 z-[9999] pointer-events-none"
      style={{
        mixBlendMode: 'difference',
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 0.2s',
        transform: 'translate(-50%, -50%)',
      }}
    >
      <div 
        className="cursor-outline w-10 h-10 border-2 border-white rounded-full absolute"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />
      <div 
        className="cursor-dot w-2 h-2 bg-white rounded-full absolute"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />
    </div>
  );
};

