'use client';

import React, { useRef, useEffect, forwardRef } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/animations/gsap-config';
import { Button } from './Button';
import { cn } from '@/lib/utils/cn';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  magnetic?: boolean;
  ripple?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const MagneticButton = forwardRef<HTMLButtonElement, MagneticButtonProps>(
  (
    {
      magnetic = true,
      ripple = true,
      className,
      children,
      variant = 'primary',
      size = 'md',
      onClick,
      ...props
    },
    ref
  ) => {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const rippleRef = useRef<HTMLSpanElement>(null);
    const internalRef = ref || buttonRef;

    useEffect(() => {
      const button = typeof internalRef === 'function' ? null : (internalRef?.current || buttonRef.current);
      if (!button || prefersReducedMotion()) return;

      if (magnetic) {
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

        return () => {
          button.removeEventListener('mousemove', handleMouseMove);
          button.removeEventListener('mouseleave', handleMouseLeave);
        };
      }
    }, [magnetic, internalRef]);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (ripple && rippleRef.current && !prefersReducedMotion()) {
        const button = typeof internalRef === 'function' ? null : (internalRef?.current || buttonRef.current);
        if (!button) return;

        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const size = Math.max(rect.width, rect.height);

        const ripple = rippleRef.current;
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${x - size / 2}px`;
        ripple.style.top = `${y - size / 2}px`;

        gsap.fromTo(
          ripple,
          { scale: 0, opacity: 0.6 },
          {
            scale: 2,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
          }
        );
      }

      onClick?.(e);
    };

    return (
      <Button
        ref={internalRef}
        variant={variant}
        size={size}
        className={cn('relative overflow-hidden', className)}
        onClick={handleClick}
        {...props}
      >
        {children}
        {ripple && (
          <span
            ref={rippleRef}
            className="absolute rounded-full bg-white/30 pointer-events-none"
            style={{
              transform: 'translate(-50%, -50%)',
              left: '50%',
              top: '50%',
            }}
          />
        )}
      </Button>
    );
  }
);

MagneticButton.displayName = 'MagneticButton';

