'use client';

import React from 'react';
import { Tour } from '@/types';

interface TourIncludedProps {
  tour: Tour;
}

export const TourIncluded: React.FC<TourIncludedProps> = ({ tour }) => {
  return (
    <div className="tour-included-wrapper">
      <h2
        className="tour-included-title text-[var(--text-4xl)] md:text-[var(--text-5xl)] font-serif font-bold text-[var(--primary-black)] mb-8 md:mb-10 lg:mb-12"
        style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
      >
        What's Included
      </h2>

      <div className="tour-included-grid grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
        {/* Included */}
        {tour.included && tour.included.length > 0 && (
          <div className="tour-included-section" data-aos="fade-up">
            <h3
              className="font-serif font-bold text-[var(--primary-black)] mb-6 md:mb-8 flex items-center gap-3"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'var(--text-2xl)',
                lineHeight: 'var(--leading-tight)',
              }}
            >
              <svg
                className="w-6 h-6 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              Included
            </h3>
            <ul className="tour-included-list">
              {tour.included.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 md:gap-4"
                >
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-1">
                    <svg
                      className="w-3 h-3 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span
                    className="text-[var(--primary-black)]"
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: 'var(--text-base)',
                      lineHeight: 'var(--leading-relaxed)',
                    }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Excluded */}
        {tour.excluded && tour.excluded.length > 0 && (
          <div className="tour-excluded-section" data-aos="fade-up" data-aos-delay="100">
            <h3
              className="font-serif font-bold text-[var(--primary-black)] mb-6 md:mb-8 flex items-center gap-3"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'var(--text-2xl)',
                lineHeight: 'var(--leading-tight)',
              }}
            >
              <svg
                className="w-6 h-6 text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
              Not Included
            </h3>
            <ul className="tour-excluded-list">
              {tour.excluded.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 md:gap-4"
                >
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-red-100 flex items-center justify-center mt-1">
                    <svg
                      className="w-3 h-3 text-red-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </div>
                  <span
                    className="text-[var(--primary-black)]"
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: 'var(--text-base)',
                      lineHeight: 'var(--leading-relaxed)',
                    }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

