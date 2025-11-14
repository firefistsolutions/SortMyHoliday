'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Tour } from '@/types';

interface TourCardProps {
  tour: Tour;
  index?: number;
}

export const TourCard: React.FC<TourCardProps> = ({ tour, index = 0 }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <Link href={`/tours/${tour.id}`} className="group block h-full">
      <article
        className="tour-card h-full bg-white rounded-2xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-2 flex flex-col"
        data-aos="fade-up"
        data-aos-delay={index * 100}
      >
        {/* Image Section */}
        <div className="relative h-64 md:h-72 lg:h-80 overflow-hidden bg-gray-100">
          <Image
            src={tour.image}
            alt={tour.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Featured Badge */}
          {tour.featured && (
            <div className="absolute top-4 left-4 bg-[var(--accent-orange)] text-white px-3 py-1.5 rounded-full text-xs md:text-sm font-semibold shadow-lg z-10">
              Featured
            </div>
          )}
          
          {/* Wishlist Button */}
          <button
            onClick={handleWishlist}
            className={`absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center transition-all duration-300 z-10 hover:bg-white hover:scale-110 ${
              isWishlisted ? 'bg-white' : ''
            }`}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <svg
              className={`w-5 h-5 transition-all duration-300 ${
                isWishlisted
                  ? 'fill-red-500 scale-110'
                  : 'fill-none stroke-gray-600 group-hover:stroke-red-500'
              }`}
              viewBox="0 0 24 24"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>
        </div>

        {/* Content Section */}
        <div className="tour-card-content p-6 md:p-8 lg:p-10 flex-1 flex flex-col">
          {/* Metadata */}
          <div className="tour-card-metadata flex items-center gap-4 mb-5 md:mb-6">
            <div className="flex items-center gap-1.5">
              <svg
                className="w-4 h-4 text-[var(--warm-grey)]"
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
                className="text-[var(--warm-grey)] text-sm"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                {tour.duration}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <svg
                className="w-4 h-4 text-[var(--warm-grey)]"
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
                className="text-[var(--warm-grey)] text-sm"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                {tour.groupSize}
              </span>
            </div>
            <div className="flex items-center gap-1.5 ml-auto">
              <svg
                className="w-4 h-4 text-[var(--warm-grey)]"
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
                className="text-[var(--warm-grey)] text-sm"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                {tour.region}
              </span>
            </div>
          </div>
          
          {/* Title */}
          <h3
            className="tour-card-title font-serif font-bold text-[var(--primary-black)] mb-4 md:mb-5"
            style={{
              fontFamily: 'var(--font-serif)',
              lineHeight: 'var(--leading-tight)',
              fontSize: 'var(--text-xl)',
            }}
          >
            {tour.title}
          </h3>
          
          {/* Description */}
          <p
            className="tour-card-description text-[var(--warm-grey)] mb-6 md:mb-8 flex-1 line-clamp-3"
            style={{
              fontFamily: 'var(--font-sans)',
              lineHeight: 'var(--leading-relaxed)',
              fontSize: 'var(--text-base)',
            }}
          >
            {tour.description}
          </p>
          
          {/* Footer with Price and Button */}
          <div className="tour-card-footer flex items-center justify-between gap-4 pt-6 md:pt-8 border-t border-gray-200/60">
            <div>
              <span
                className="text-[var(--warm-grey)] text-sm block mb-1"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                From
              </span>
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
            <span
              className="text-[var(--accent-orange)] font-semibold group-hover:translate-x-1 transition-transform duration-300 inline-flex items-center gap-1"
              style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-base)' }}
            >
              View Details
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
};

