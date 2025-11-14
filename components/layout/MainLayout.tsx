'use client';

import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { PageTransition } from '@/components/ui/PageTransition';
import { PageAnimations } from '@/components/animations/PageAnimations';

interface MainLayoutProps {
  children: React.ReactNode;
  enablePageAnimations?: boolean;
  enableTextReveal?: boolean;
  enableParallax?: boolean;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  enablePageAnimations = true,
  enableTextReveal = true,
  enableParallax = true,
}) => {
  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-[100px]">
          {enablePageAnimations && (
            <PageAnimations
              enableTextReveal={enableTextReveal}
              enableParallax={enableParallax}
            />
          )}
          {children}
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
};
