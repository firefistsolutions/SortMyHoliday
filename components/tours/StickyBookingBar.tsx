'use client';

import React, { useState, useEffect } from 'react';
import { Tour } from '@/types';
import { Button } from '@/components/ui/Button';
import { gsap, ScrollTrigger } from '@/lib/animations/gsap-config';

interface StickyBookingBarProps {
  tour: Tour;
}

export const StickyBookingBar: React.FC<StickyBookingBarProps> = ({ tour }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const bookingBar = document.querySelector('.sticky-booking-bar');
    if (!bookingBar) return;

    ScrollTrigger.create({
      trigger: '.tour-detail-gallery-section',
      start: 'bottom top',
      end: 'bottom bottom',
      onEnter: () => setIsVisible(true),
      onLeave: () => setIsVisible(false),
      onEnterBack: () => setIsVisible(true),
      onLeaveBack: () => setIsVisible(false),
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger === '.tour-detail-gallery-section') {
          trigger.kill();
        }
      });
    };
  }, []);

  return (
    <div
      className={`sticky-booking-bar fixed bottom-0 left-0 right-0 z-50 bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.1)] border-t border-gray-200 transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="container mx-auto px-6 md:px-10 lg:px-20">
        <div className="sticky-booking-content flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6 py-4 md:py-5 lg:py-6">
          {/* Tour Info */}
          <div className="sticky-booking-info flex-1 min-w-0">
            <h3
              className="font-serif font-bold text-[var(--primary-black)] mb-1 md:mb-2 truncate"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'var(--text-xl)',
                lineHeight: 'var(--leading-tight)',
              }}
            >
              {tour.title}
            </h3>
            <div className="flex items-center gap-4">
              <span
                className="text-[var(--warm-grey)]"
                style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}
              >
                {tour.duration}
              </span>
              <span
                className="font-bold text-[var(--accent-orange)]"
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'var(--text-2xl)',
                }}
              >
                From ${tour.price.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Book Now Button */}
          <div className="sticky-booking-actions flex-shrink-0">
            <Button variant="primary" size="lg">
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

