'use client';

import React, { useRef, useEffect } from 'react';
import Image, { ImageProps } from 'next/image';
import { gsap, prefersReducedMotion } from '@/lib/animations/gsap-config';
import { cn } from '@/lib/utils/cn';

interface ImageHoverProps extends Omit<ImageProps, 'onMouseEnter' | 'onMouseLeave'> {
  hoverScale?: number;
  hoverBrightness?: number;
  className?: string;
}

export const ImageHover: React.FC<ImageHoverProps> = ({
  hoverScale = 1.1,
  hoverBrightness = 1.1,
  className,
  ...props
}) => {
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!imageRef.current || prefersReducedMotion()) return;

    const imageContainer = imageRef.current;
    const imageElement = imageContainer.querySelector('img');

    if (!imageElement) return;

    const handleMouseEnter = () => {
      gsap.to(imageElement, {
        scale: hoverScale,
        filter: `brightness(${hoverBrightness})`,
        duration: 0.6,
        ease: 'power2.out',
      });
    };

    const handleMouseLeave = () => {
      gsap.to(imageElement, {
        scale: 1,
        filter: 'brightness(1)',
        duration: 0.6,
        ease: 'power2.out',
      });
    };

    imageContainer.addEventListener('mouseenter', handleMouseEnter);
    imageContainer.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      imageContainer.removeEventListener('mouseenter', handleMouseEnter);
      imageContainer.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [hoverScale, hoverBrightness]);

  return (
    <div ref={imageRef} className={cn('overflow-hidden', className)}>
      <Image {...props} className={cn('transition-transform duration-700', props.className)} />
    </div>
  );
};

