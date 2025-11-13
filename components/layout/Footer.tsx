'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

const footerLinks = {
  company: [
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact' },
    { href: '/careers', label: 'Careers' },
    { href: '/blog', label: 'Blog' },
  ],
  destinations: [
    { href: '/destinations/europe', label: 'Europe' },
    { href: '/destinations/asia', label: 'Asia' },
    { href: '/destinations/africa', label: 'Africa' },
    { href: '/destinations/americas', label: 'Americas' },
  ],
  support: [
    { href: '/faq', label: 'FAQ' },
    { href: '/terms', label: 'Terms & Conditions' },
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/cancellation', label: 'Cancellation Policy' },
  ],
};

const socialLinks = [
  { name: 'Facebook', href: '#', icon: '📘' },
  { name: 'Instagram', href: '#', icon: '📷' },
  { name: 'Twitter', href: '#', icon: '🐦' },
  { name: 'LinkedIn', href: '#', icon: '💼' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[var(--off-white)] border-t border-gray-200/50">
      <div className="container mx-auto px-6 md:px-10 lg:px-20">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 lg:gap-20 py-20 md:py-24 lg:py-28">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-8">
              <h2 
                className="text-[var(--text-3xl)] font-serif font-bold text-[var(--accent-orange)]"
                style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
              >
                Sort My Holiday
              </h2>
            </Link>
            <p 
              className="text-[var(--warm-grey)] mb-10 text-[var(--text-base)] md:text-[var(--text-lg)]"
              style={{ fontFamily: 'var(--font-sans)', lineHeight: 'var(--leading-relaxed)' }}
            >
              Discover your next exceptional journey with hand-crafted tours
              tailored for you.
            </p>
            <div className="flex gap-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-12 h-12 flex items-center justify-center text-2xl hover:scale-110 transition-transform duration-300 rounded-full hover:bg-[var(--accent-orange)]/10"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 
              className="font-semibold text-[var(--text-2xl)] md:text-[var(--text-3xl)] text-[var(--primary-black)] mb-8"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Company
            </h3>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--warm-grey)] hover:text-[var(--accent-orange)] transition-colors duration-300 text-[var(--text-base)]"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations Links */}
          <div>
            <h3 
              className="font-semibold text-[var(--text-2xl)] md:text-[var(--text-3xl)] text-[var(--primary-black)] mb-8"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Destinations
            </h3>
            <ul className="space-y-4">
              {footerLinks.destinations.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--warm-grey)] hover:text-[var(--accent-orange)] transition-colors duration-300 text-[var(--text-base)]"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 
              className="font-semibold text-[var(--text-2xl)] md:text-[var(--text-3xl)] text-[var(--primary-black)] mb-8"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Support
            </h3>
            <ul className="space-y-4">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--warm-grey)] hover:text-[var(--accent-orange)] transition-colors duration-300 text-[var(--text-base)]"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-gray-200/50 pt-20 md:pt-24 lg:pt-28 pb-20 md:pb-24 lg:pb-28">
          <div className="max-w-lg">
            <h3 
              className="font-semibold text-[var(--text-2xl)] md:text-[var(--text-3xl)] text-[var(--primary-black)] mb-6"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Subscribe to Our Newsletter
            </h3>
            <p 
              className="text-[var(--warm-grey)] mb-8 text-[var(--text-base)] md:text-[var(--text-lg)]"
              style={{ fontFamily: 'var(--font-sans)', lineHeight: 'var(--leading-relaxed)' }}
            >
              Get travel inspiration and exclusive offers delivered to your
              inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-6 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--accent-orange)] focus:border-transparent text-[var(--text-base)]"
                style={{ fontFamily: 'var(--font-sans)' }}
              />
              <Button variant="primary" size="md" type="submit">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200/50 pt-12 md:pt-16 lg:pt-20 pb-12 md:pb-16 lg:pb-20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p 
              className="text-[var(--warm-grey)] text-[var(--text-sm)] md:text-[var(--text-base)]"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              © {new Date().getFullYear()} Sort My Holiday. All rights
              reserved.
            </p>
            <div className="flex gap-8 md:gap-10 text-[var(--text-sm)] md:text-[var(--text-base)] text-[var(--warm-grey)]">
              <Link
                href="/terms"
                className="hover:text-[var(--accent-orange)] transition-colors"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                Terms
              </Link>
              <Link
                href="/privacy"
                className="hover:text-[var(--accent-orange)] transition-colors"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                Privacy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

