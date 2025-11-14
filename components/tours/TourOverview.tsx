'use client';

import React from 'react';
import { Tour } from '@/types';

interface TourOverviewProps {
  tour: Tour;
}

export const TourOverview: React.FC<TourOverviewProps> = ({ tour }) => {
  return (
    <div className="tour-overview-wrapper">
      {/* Title */}
      <h1
        className="tour-overview-title font-serif font-bold text-[var(--primary-black)] mb-6 md:mb-8 lg:mb-10"
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'var(--text-5xl)',
          lineHeight: 'var(--leading-tight)',
        }}
      >
        {tour.title}
      </h1>

      {/* Metadata */}
      <div className="tour-overview-metadata flex flex-wrap items-center gap-6 md:gap-8 mb-8 md:mb-10 lg:mb-12 pb-8 md:pb-10 lg:pb-12 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <svg
            className="w-5 h-5 text-[var(--accent-orange)]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span
            className="text-[var(--primary-black)] font-medium"
            style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-base)' }}
          >
            {tour.duration}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <svg
            className="w-5 h-5 text-[var(--accent-orange)]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <span
            className="text-[var(--primary-black)] font-medium"
            style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-base)' }}
          >
            {tour.groupSize}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <svg
            className="w-5 h-5 text-[var(--accent-orange)]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <span
            className="text-[var(--primary-black)] font-medium"
            style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-base)' }}
          >
            {tour.region}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <svg
            className="w-5 h-5 text-[var(--accent-orange)]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span
            className="font-bold text-[var(--accent-orange)]"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'var(--text-2xl)',
            }}
          >
            ${tour.price.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Description */}
      <div className="tour-overview-description">
        <p
          className="text-[var(--warm-grey)] leading-relaxed"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'var(--text-lg)',
            lineHeight: 'var(--leading-relaxed)',
          }}
        >
          {tour.description}
        </p>
      </div>
    </div>
  );
};

