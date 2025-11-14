'use client';

import React, { useState } from 'react';
import { ItineraryDay } from '@/types';
import { gsap } from '@/lib/animations/gsap-config';

interface TourItineraryProps {
  itinerary: ItineraryDay[];
}

export const TourItinerary: React.FC<TourItineraryProps> = ({ itinerary }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    const content = document.getElementById(`itinerary-content-${index}`);
    const icon = document.getElementById(`itinerary-icon-${index}`);

    if (openIndex === index) {
      // Close current
      if (content && icon) {
        gsap.to(content, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.inOut',
        });
        gsap.to(icon, {
          rotation: 0,
          duration: 0.3,
        });
      }
      setOpenIndex(null);
    } else {
      // Close previously open
      if (openIndex !== null) {
        const prevContent = document.getElementById(`itinerary-content-${openIndex}`);
        const prevIcon = document.getElementById(`itinerary-icon-${openIndex}`);
        if (prevContent && prevIcon) {
          gsap.to(prevContent, {
            height: 0,
            opacity: 0,
            duration: 0.3,
            ease: 'power2.inOut',
          });
          gsap.to(prevIcon, {
            rotation: 0,
            duration: 0.3,
          });
        }
      }

      // Open new
      setOpenIndex(index);
      if (content && icon) {
        gsap.fromTo(
          content,
          { height: 0, opacity: 0 },
          {
            height: 'auto',
            opacity: 1,
            duration: 0.4,
            ease: 'power2.out',
          }
        );
        gsap.to(icon, {
          rotation: 180,
          duration: 0.3,
        });
      }
    }
  };

  return (
    <div className="tour-itinerary-wrapper">
      <h2
        className="tour-itinerary-title text-[var(--text-4xl)] md:text-[var(--text-5xl)] font-serif font-bold text-[var(--primary-black)] mb-8 md:mb-10 lg:mb-12"
        style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
      >
        Itinerary
      </h2>

      <div className="tour-itinerary-list">
        {itinerary.map((day, index) => (
          <div
            key={day.day}
            className="tour-itinerary-item bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
            data-aos="fade-up"
            data-aos-delay={index * 50}
          >
            {/* Header */}
            <button
              onClick={() => handleToggle(index)}
              className="tour-itinerary-header w-full flex items-center justify-between gap-4 p-6 md:p-8 text-left hover:bg-[var(--off-white)] transition-colors duration-300"
            >
              <div className="flex items-center gap-4 md:gap-6 flex-1 min-w-0">
                <div className="tour-itinerary-day-number flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full bg-[var(--accent-orange)] text-white flex items-center justify-center font-bold">
                  <span
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 'var(--text-xl)',
                    }}
                  >
                    {String(day.day).padStart(2, '0')}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3
                    className="font-serif font-bold text-[var(--primary-black)] mb-1 md:mb-2"
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 'var(--text-xl)',
                      lineHeight: 'var(--leading-tight)',
                    }}
                  >
                    {day.title}
                  </h3>
                </div>
              </div>
              <svg
                id={`itinerary-icon-${index}`}
                className="flex-shrink-0 w-6 h-6 text-[var(--accent-orange)] transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {/* Content */}
            <div
              id={`itinerary-content-${index}`}
              className="tour-itinerary-content overflow-hidden"
              style={{ height: openIndex === index ? 'auto' : 0, opacity: openIndex === index ? 1 : 0 }}
            >
              <div className="p-6 md:p-8 pt-0 md:pt-0">
                <p
                  className="text-[var(--warm-grey)]"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'var(--text-base)',
                    lineHeight: 'var(--leading-relaxed)',
                  }}
                >
                  {day.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

