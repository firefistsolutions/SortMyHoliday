'use client';

import React, { useEffect } from 'react';
import { initAOS, refreshAOS } from '@/lib/animations/aos-config';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { ScrollProgress } from '@/components/ui/ScrollProgress';

export const Providers: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  useEffect(() => {
    // Initialize AOS
    initAOS();

    // Refresh AOS on window load
    window.addEventListener('load', refreshAOS);

    return () => {
      window.removeEventListener('load', refreshAOS);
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

