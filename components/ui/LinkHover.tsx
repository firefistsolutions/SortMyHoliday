'use client';

import React, { useRef, useEffect } from 'react';
import Link, { LinkProps } from 'next/link';
import { gsap, prefersReducedMotion } from '@/lib/animations/gsap-config';
import { cn } from '@/lib/utils/cn';

interface LinkHoverProps extends LinkProps {
  children: React.ReactNode;
  className?: string;
  underline?: boolean;
  magnetic?: boolean;
}

export const LinkHover: React.FC<LinkHoverProps> = ({
  children,
  className,
  underline = true,
  magnetic = false,
  ...props
}) => {
  const linkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!linkRef.current || prefersReducedMotion()) return;

    const link = linkRef.current;

    if (magnetic) {
      const handleMouseMove = (e: MouseEvent) => {
        const rect = link.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(link, {
          x: x * 0.1,
          y: y * 0.1,
          duration: 0.3,
          ease: 'power2.out',
        });
      };

      const handleMouseLeave = () => {
        gsap.to(link, {
          x: 0,
          y: 0,
          duration: 0.3,
          ease: 'power2.out',
        });
      };

      link.addEventListener('mousemove', handleMouseMove);
      link.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        link.removeEventListener('mousemove', handleMouseMove);
        link.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, [magnetic]);

  return (
    <Link
      ref={linkRef}
      className={cn(
        'relative inline-block transition-colors duration-300',
        underline && 'after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-[var(--accent-orange)] after:w-0 after:transition-all after:duration-300 hover:after:w-full',
        className
      )}
      {...props}
    >
      {children}
    </Link>
  );
};

