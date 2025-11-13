'use client';

import React, { useEffect, useState } from 'react';
import { gsap } from '@/lib/animations/gsap-config';

export const ScrollProgress: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;

      gsap.to('.scroll-progress-bar', {
        width: `${scrollPercent}%`,
        duration: 0.1,
      });

      setProgress(scrollPercent);
    };

    window.addEventListener('scroll', updateScrollProgress);
    updateScrollProgress(); // Initial call

    return () => window.removeEventListener('scroll', updateScrollProgress);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-1 bg-[var(--off-white)] z-[9999]">
      <div
        className="scroll-progress-bar h-full bg-[var(--accent-orange)] transition-all duration-100"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

