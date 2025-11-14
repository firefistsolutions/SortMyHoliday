'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/MainLayout';
import { TourCard, TourFilters, FilterState } from '@/components/tours';
import { Tour } from '@/types';
import { gsap } from '@/lib/animations/gsap-config';

// Sample tour data
const allTours: Tour[] = [
  {
    id: '1',
    title: 'Amalfi Coast Luxury Escape',
    description: 'Experience Italian coastal elegance with private villas, exclusive wine tastings, and breathtaking Mediterranean views.',
    price: 3499,
    duration: '7 Days',
    groupSize: 'Max 12',
    image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?q=80&w=2070&auto=format&fit=crop',
    region: 'Europe',
    style: 'Luxury',
    featured: true,
  },
  {
    id: '2',
    title: 'Japanese Cherry Blossom Journey',
    description: 'Discover the beauty of sakura season with traditional ryokans, cultural immersion, and serene temple visits.',
    price: 4299,
    duration: '10 Days',
    groupSize: 'Max 10',
    image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=2069&auto=format&fit=crop',
    region: 'Asia',
    style: 'Cultural',
    featured: true,
  },
  {
    id: '3',
    title: 'Safari Adventure in Kenya',
    description: 'Witness the great migration and stay in luxury tented camps with expert guides and wildlife encounters.',
    price: 5499,
    duration: '12 Days',
    groupSize: 'Max 8',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2068&auto=format&fit=crop',
    region: 'Africa',
    style: 'Adventure',
    featured: true,
  },
  {
    id: '4',
    title: 'Iceland Northern Lights',
    description: 'Chase the aurora borealis in luxury with hot springs, glaciers, and unique Icelandic experiences.',
    price: 3999,
    duration: '8 Days',
    groupSize: 'Max 14',
    image: 'https://images.unsplash.com/photo-1531168556467-80aace0d0144?q=80&w=2074&auto=format&fit=crop',
    region: 'Europe',
    style: 'Adventure',
    featured: false,
  },
  {
    id: '5',
    title: 'Bali Paradise Retreat',
    description: 'Relax in luxury resorts, explore ancient temples, and experience authentic Balinese culture and cuisine.',
    price: 2799,
    duration: '6 Days',
    groupSize: 'Max 12',
    image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2070&auto=format&fit=crop',
    region: 'Asia',
    style: 'Romantic',
    featured: false,
  },
  {
    id: '6',
    title: 'Peruvian Andes Expedition',
    description: 'Trek through ancient Incan trails, visit Machu Picchu, and experience rich Andean culture and cuisine.',
    price: 4499,
    duration: '14 Days',
    groupSize: 'Max 10',
    image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=2070&auto=format&fit=crop',
    region: 'Americas',
    style: 'Adventure',
    featured: false,
  },
  {
    id: '7',
    title: 'French Riviera Elegance',
    description: 'Indulge in the glamour of the French Riviera with luxury hotels, fine dining, and exclusive experiences.',
    price: 4999,
    duration: '9 Days',
    groupSize: 'Max 8',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop',
    region: 'Europe',
    style: 'Luxury',
    featured: true,
  },
  {
    id: '8',
    title: 'New Zealand Adventure',
    description: 'Explore stunning landscapes, adventure activities, and experience the best of both islands in comfort.',
    price: 3799,
    duration: '11 Days',
    groupSize: 'Max 12',
    image: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?q=80&w=2070&auto=format&fit=crop',
    region: 'Oceania',
    style: 'Adventure',
    featured: false,
  },
  {
    id: '9',
    title: 'Moroccan Cultural Journey',
    description: 'Immerse yourself in vibrant souks, ancient medinas, and luxury desert camps under the stars.',
    price: 3299,
    duration: '10 Days',
    groupSize: 'Max 10',
    image: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?q=80&w=2070&auto=format&fit=crop',
    region: 'Africa',
    style: 'Cultural',
    featured: false,
  },
];

export default function ToursPage() {
  const [filters, setFilters] = useState<FilterState>({
    region: '',
    duration: '',
    style: '',
  });
  const [appliedFilters, setAppliedFilters] = useState<FilterState>(filters);

  // Filter tours based on applied filters
  const filteredTours = useMemo(() => {
    return allTours.filter((tour) => {
      // Region filter
      if (appliedFilters.region && tour.region !== appliedFilters.region) {
        return false;
      }

      // Duration filter
      if (appliedFilters.duration) {
        const tourDays = parseInt(tour.duration);
        if (appliedFilters.duration.includes('-')) {
          const [min, max] = appliedFilters.duration.split('-').map(Number);
          if (tourDays < min || tourDays > max) return false;
        } else if (appliedFilters.duration === '15+') {
          if (tourDays < 15) return false;
        }
      }

      // Style filter
      if (appliedFilters.style && tour.style !== appliedFilters.style) {
        return false;
      }

      return true;
    });
  }, [appliedFilters]);

  const handleApplyFilters = () => {
    setAppliedFilters(filters);
    
    // Animate filter results
    const grid = document.querySelector('.tours-grid');
    if (grid) {
      gsap.to(grid, {
        opacity: 0,
        y: -20,
        duration: 0.3,
        onComplete: () => {
          gsap.fromTo(
            '.tour-card',
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.1,
              ease: 'power3.out',
            }
          );
          gsap.to(grid, { opacity: 1, y: 0, duration: 0.3 });
        },
      });
    }
  };

  const handleResetFilters = () => {
    const resetFilters: FilterState = { region: '', duration: '', style: '' };
    setFilters(resetFilters);
    setAppliedFilters(resetFilters);
  };

  return (
    <MainLayout>
      {/* Page Header with Hero Banner */}
      <section className="tours-page-header relative min-h-[50vh] md:min-h-[60vh] lg:min-h-[65vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2070&auto=format&fit=crop"
            alt="Tours and Packages"
            fill
            className="object-cover parallax-bg"
            priority
            quality={90}
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>

        {/* Header Content */}
        <div className="tours-header-content relative z-10 container mx-auto px-6 md:px-10 lg:px-20 py-20 md:py-24 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            {/* Breadcrumbs */}
            <nav
              className="mb-6 md:mb-8 flex items-center justify-center gap-2 text-white/80"
              aria-label="Breadcrumb"
              data-aos="fade-up"
            >
              <Link
                href="/"
                className="hover:text-white transition-colors duration-300"
                style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}
              >
                Home
              </Link>
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}>
                /
              </span>
              <span
                className="text-white"
                style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}
              >
                Tours
              </span>
            </nav>

            {/* Page Title */}
            <h1
              className="text-[var(--text-5xl)] md:text-[var(--text-6xl)] lg:text-[4.5rem] font-serif font-bold text-white mb-4 md:mb-6 drop-shadow-lg"
              style={{
                fontFamily: 'var(--font-serif)',
                lineHeight: 'var(--leading-tight)',
              }}
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Discover Your Perfect Journey
            </h1>
            <p
              className="text-white/90 text-[var(--text-lg)] md:text-[var(--text-xl)] max-w-2xl mx-auto drop-shadow-md"
              style={{
                fontFamily: 'var(--font-sans)',
                lineHeight: 'var(--leading-relaxed)',
              }}
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Hand-crafted tours designed to create unforgettable memories
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="tours-listing-section section bg-[var(--off-white)] py-20 md:py-24 lg:py-32">
        <div className="container mx-auto px-6 md:px-10 lg:px-20">
          {/* Filters */}
          <div className="mb-12 md:mb-16 lg:mb-20" data-aos="fade-up">
            <TourFilters
              filters={filters}
              onFilterChange={setFilters}
              onApplyFilters={handleApplyFilters}
              onResetFilters={handleResetFilters}
            />
          </div>

          {/* Results Count */}
          <div className="mb-10 md:mb-12 lg:mb-16" data-aos="fade-up" data-aos-delay="100">
            <p
              className="text-[var(--warm-grey)]"
              style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-base)' }}
            >
              Showing <span className="font-semibold text-[var(--primary-black)]">{filteredTours.length}</span>{' '}
              {filteredTours.length === 1 ? 'tour' : 'tours'}
            </p>
          </div>

          {/* Tours Grid */}
          {filteredTours.length > 0 ? (
            <div className="tours-grid-wrapper">
              <div className="tours-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {filteredTours.map((tour, index) => (
                  <TourCard key={tour.id} tour={tour} index={index} />
                ))}
              </div>
            </div>
          ) : (
            /* Empty State */
            <div className="tours-empty-state text-center py-20 md:py-32 lg:py-40" data-aos="fade-up">
              <div className="max-w-md mx-auto">
                <svg
                  className="w-24 h-24 mx-auto mb-6 text-[var(--warm-grey)]/30"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <h3
                  className="font-serif font-bold text-[var(--primary-black)] mb-4"
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'var(--text-3xl)',
                    lineHeight: 'var(--leading-tight)',
                  }}
                >
                  No Tours Found
                </h3>
                <p
                  className="text-[var(--warm-grey)] mb-8"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'var(--text-base)',
                    lineHeight: 'var(--leading-relaxed)',
                  }}
                >
                  Try adjusting your filters to find more tours
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-3 bg-[var(--accent-orange)] text-white font-semibold rounded-xl hover:bg-[var(--accent-orange-hover)] transition-all duration-300"
                  style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-base)' }}
                >
                  Reset Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </MainLayout>
  );
}

