'use client';

import React, { useEffect, useState } from 'react';
import { LoadingSpinner } from './LoadingSpinner';

interface PageLoaderProps {
  onComplete?: () => void;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            onComplete?.();
          }, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[var(--pure-white)]">
      <div className="mb-8 animate-pulse">
        <h1 className="text-4xl font-serif font-bold text-[var(--accent-orange)]">
          Sort My Holiday
        </h1>
      </div>
      
      <div className="w-64 h-1 bg-[var(--off-white)] rounded-full overflow-hidden">
        <div
          className="h-full bg-[var(--accent-orange)] transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      <div className="mt-8">
        <LoadingSpinner size="md" />
      </div>
    </div>
  );
};

