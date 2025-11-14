'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';
import { gsap } from '@/lib/animations/gsap-config';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/destinations', label: 'Destinations' },
  { href: '/tours', label: 'Tours' },
  { href: '/inspiration', label: 'Inspiration' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileNavItems = document.querySelectorAll('.mobile-nav li');
    const mobileNavButton = document.querySelector('.mobile-nav button');

    if (!mobileNav) return;

    // Animate mobile menu
    if (isMobileMenuOpen) {
      gsap.fromTo(
        mobileNav,
        { x: '-100%', opacity: 0 },
        { x: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }
      );
      gsap.fromTo(
        mobileNavItems,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3, stagger: 0.1, delay: 0.2 }
      );
      if (mobileNavButton) {
        gsap.fromTo(
          mobileNavButton,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.3, delay: 0.5 }
        );
      }
    } else {
      gsap.to(mobileNav, {
        x: '-100%',
        opacity: 0,
        duration: 0.3,
        ease: 'power3.in',
      });
    }
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 w-full z-[1000] transition-all duration-400',
          isScrolled
            ? 'h-20 shadow-[0_4px_20px_rgba(0,0,0,0.08)] bg-white/95 backdrop-blur-md'
            : 'h-[100px] bg-white/95 backdrop-blur-md'
        )}
      >
        <div className="container mx-auto px-6 md:px-10 lg:px-20 h-full">
          <div className="flex items-center justify-between h-full">
            {/* Logo */}
            <Link href="/" className="flex items-center z-50">
              <h1 
                className="text-[var(--text-3xl)] md:text-[var(--text-4xl)] font-serif font-bold text-[var(--accent-orange)]"
                style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
              >
                Sort My Holiday
              </h1>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-12">
              <ul className="flex items-center gap-12">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={cn(
                          'relative text-[var(--text-base)] md:text-[var(--text-lg)] text-[var(--warm-grey)] font-medium transition-colors duration-300',
                          isActive && 'text-[var(--accent-orange)]',
                          'hover:text-[var(--accent-orange)]',
                          'nav-link'
                        )}
                        style={{ fontFamily: 'var(--font-sans)' }}
                      >
                        {link.label}
                        <span
                          className={cn(
                            'absolute bottom-[-4px] left-0 h-0.5 bg-[var(--accent-orange)] transition-all duration-300',
                            isActive ? 'w-full' : 'w-0 group-hover:w-full'
                          )}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* CTA Button - Desktop */}
            <div className="hidden lg:block">
              <Button variant="primary" size="lg">
                Talk to a Designer
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className={cn(
                'lg:hidden flex flex-col gap-1.5 z-50 p-2',
                isMobileMenuOpen && 'active'
              )}
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
            >
              <span
                className={cn(
                  'block w-6 h-0.5 bg-[var(--primary-black)] transition-all duration-300',
                  isMobileMenuOpen && 'translate-y-2 rotate-45'
                )}
              />
              <span
                className={cn(
                  'block w-6 h-0.5 bg-[var(--primary-black)] transition-all duration-300',
                  isMobileMenuOpen && 'opacity-0'
                )}
              />
              <span
                className={cn(
                  'block w-6 h-0.5 bg-[var(--primary-black)] transition-all duration-300',
                  isMobileMenuOpen && '-translate-y-2 -rotate-45'
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <div
        className={cn(
          'mobile-nav fixed inset-0 top-0 left-0 w-full h-screen bg-white z-[999] transform -translate-x-full lg:hidden',
          isMobileMenuOpen && 'translate-x-0'
        )}
      >
        <div className="container mx-auto px-6 pt-32">
          <nav className="flex flex-col">
            <ul className="flex flex-col gap-10">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        'text-[var(--text-2xl)] md:text-[var(--text-3xl)] font-medium transition-colors duration-300',
                        isActive
                          ? 'text-[var(--accent-orange)]'
                          : 'text-[var(--warm-grey)] hover:text-[var(--accent-orange)]'
                      )}
                      style={{ fontFamily: 'var(--font-sans)' }}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-16">
              <Button variant="primary" size="lg" className="w-full">
                Talk to a Designer
              </Button>
            </div>
          </nav>
        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-[998] lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

