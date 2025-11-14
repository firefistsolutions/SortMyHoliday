'use client';

import React, { useRef, useEffect } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/animations/gsap-config';
import { cn } from '@/lib/utils/cn';

interface CardHoverProps {
  children: React.ReactNode;
  className?: string;
  hoverLift?: boolean;
  hoverScale?: boolean;
  hoverGlow?: boolean;
}

export const CardHover: React.FC<CardHoverProps> = ({
  children,
  className,
  hoverLift = true,
  hoverScale = false,
  hoverGlow = false,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardRef.current || prefersReducedMotion()) return;

    const card = cardRef.current;

    const handleMouseEnter = () => {
      const animations: { [key: string]: any } = {
        duration: 0.4,
        ease: 'power2.out',
      };

      if (hoverLift) {
        animations.y = -8;
      }
      if (hoverScale) {
        animations.scale = 1.02;
      }
      if (hoverGlow) {
        animations.boxShadow = '0 12px 40px rgba(193, 90, 0, 0.3)';
      }

      gsap.to(card, animations);
    };

    const handleMouseLeave = () => {
      gsap.to(card, {
        y: 0,
        scale: 1,
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.12)',
        duration: 0.4,
        ease: 'power2.out',
      });
    };

    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mouseenter', handleMouseEnter);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [hoverLift, hoverScale, hoverGlow]);

  return (
    <div
      ref={cardRef}
      className={cn('transition-all duration-300', className)}
      style={{ willChange: 'transform, box-shadow' }}
    >
      {children}
    </div>
  );
};

