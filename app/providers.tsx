'use client';

import React, { useEffect } from 'react';
import { initAOS, refreshAOS } from '@/lib/animations/aos-config';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { ScrollProgress } from '@/components/ui/ScrollProgress';

export const Providers: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  useEffect(() => {
    // Initialize AOS after a short delay to ensure DOM is ready
    const initTimer = setTimeout(() => {
      initAOS();
    }, 100);

    // Refresh AOS on window load
    const handleLoad = () => {
      refreshAOS();
    };
    window.addEventListener('load', handleLoad);

    // Also refresh after a delay
    const refreshTimer = setTimeout(() => {
      refreshAOS();
    }, 500);

    return () => {
      clearTimeout(initTimer);
      clearTimeout(refreshTimer);
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      {children}
    </>
  );
};

