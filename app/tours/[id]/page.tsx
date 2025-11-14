'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/MainLayout';
import { Tour } from '@/types';
import { TourGallery } from '@/components/tours/TourGallery';
import { StickyBookingBar } from '@/components/tours/StickyBookingBar';
import { TourOverview } from '@/components/tours/TourOverview';
import { TourItinerary } from '@/components/tours/TourItinerary';
import { TourMap } from '@/components/tours/TourMap';
import { TourIncluded } from '@/components/tours/TourIncluded';
import { RelatedTours } from '@/components/tours/RelatedTours';

// Sample tour data - in production, this would come from an API
const getTourData = (id: string): Tour | null => {
  const tours: Tour[] = [
    {
      id: '1',
      title: 'Amalfi Coast Luxury Escape',
      description: 'Experience Italian coastal elegance with private villas, exclusive wine tastings, and breathtaking Mediterranean views. This carefully curated journey takes you through the most beautiful coastal towns of Italy, where luxury meets authentic Italian culture.',
      price: 3499,
      duration: '7 Days',
      groupSize: 'Max 12',
      image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?q=80&w=2070&auto=format&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop',
      ],
      region: 'Europe',
      style: 'Luxury',
      featured: true,
      highlights: [
        'Private villa accommodations with sea views',
        'Exclusive wine tasting at local vineyards',
        'Private boat tour along the coast',
        'Cooking class with a local chef',
        'Guided tours of Positano, Ravello, and Amalfi',
      ],
      included: [
        '6 nights luxury accommodation',
        'All breakfasts and 4 dinners',
        'Private transportation',
        'Expert local guide',
        'All entrance fees',
        'Wine tasting experiences',
      ],
      excluded: [
        'International flights',
        'Travel insurance',
        'Personal expenses',
        'Gratuities',
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Naples',
          description: 'Welcome to Italy! Upon arrival at Naples airport, you\'ll be transferred to your luxury villa in Positano. After check-in, enjoy a welcome dinner with local specialties and wine.',
        },
        {
          day: 2,
          title: 'Exploring Positano',
          description: 'Start your day with a guided walking tour of Positano, known for its colorful buildings cascading down the cliffside. Visit local artisan shops and enjoy lunch at a cliffside restaurant with stunning views.',
        },
        {
          day: 3,
          title: 'Boat Tour to Capri',
          description: 'Embark on a private boat tour to the island of Capri. Explore the Blue Grotto, visit the famous Piazzetta, and enjoy lunch at a seaside restaurant. Return to Positano in the evening.',
        },
        {
          day: 4,
          title: 'Ravello and Wine Tasting',
          description: 'Travel to Ravello, perched high above the coast. Visit the famous Villa Rufolo and enjoy a private wine tasting at a local vineyard, followed by a traditional Italian dinner.',
        },
        {
          day: 5,
          title: 'Cooking Class in Amalfi',
          description: 'Learn to cook authentic Italian dishes with a local chef in Amalfi. Visit the local market to select fresh ingredients, then prepare and enjoy a multi-course meal together.',
        },
        {
          day: 6,
          title: 'Free Day to Explore',
          description: 'Enjoy a free day to explore at your own pace. Relax on the beach, shop for local ceramics, or take an optional excursion to Pompeii. Evening farewell dinner.',
        },
        {
          day: 7,
          title: 'Departure',
          description: 'After breakfast, transfer to Naples airport for your departure flight, taking with you unforgettable memories of the Amalfi Coast.',
        },
      ],
      mapCoordinates: [
        [40.6281, 14.4861], // Naples
        [40.6281, 14.4861], // Positano
        [40.5503, 14.2426], // Capri
        [40.6514, 14.6104], // Ravello
        [40.6340, 14.6027], // Amalfi
      ],
    },
  ];

  return tours.find(tour => tour.id === id) || null;
};

interface TourDetailPageProps {
  params: {
    id: string;
  };
}

export default function TourDetailPage({ params }: TourDetailPageProps) {
  const [tour, setTour] = useState<Tour | null>(null);

  useEffect(() => {
    const tourData = getTourData(params.id);
    setTour(tourData);
  }, [params.id]);

  if (!tour) {
    return (
      <MainLayout>
        <div className="tour-detail-not-found section bg-[var(--off-white)] py-20 md:py-24 lg:py-32">
          <div className="container mx-auto px-6 md:px-10 lg:px-20 text-center">
            <h1
              className="text-[var(--text-4xl)] md:text-[var(--text-5xl)] font-serif font-bold text-[var(--primary-black)] mb-6"
              style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
            >
              Tour Not Found
            </h1>
            <p
              className="text-[var(--warm-grey)] mb-8"
              style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-lg)' }}
            >
              The tour you're looking for doesn't exist.
            </p>
            <Link
              href="/tours"
              className="inline-block px-8 py-4 bg-[var(--accent-orange)] text-white font-semibold rounded-xl hover:bg-[var(--accent-orange-hover)] transition-all duration-300"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Browse All Tours
            </Link>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      {/* Sticky Booking Bar */}
      <StickyBookingBar tour={tour} />

      {/* Tour Gallery */}
      <section className="tour-detail-gallery-section">
        <TourGallery tour={tour} />
      </section>

      {/* Main Content */}
      <section className="tour-detail-content-section section bg-white py-20 md:py-24 lg:py-32">
        <div className="container mx-auto px-6 md:px-10 lg:px-20">
          {/* Breadcrumbs */}
          <nav
            className="tour-detail-breadcrumbs mb-8 md:mb-10 lg:mb-12 flex items-center gap-2 text-[var(--warm-grey)]"
            aria-label="Breadcrumb"
            data-aos="fade-up"
          >
            <Link
              href="/"
              className="hover:text-[var(--accent-orange)] transition-colors duration-300"
              style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}
            >
              Home
            </Link>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}>/</span>
            <Link
              href="/tours"
              className="hover:text-[var(--accent-orange)] transition-colors duration-300"
              style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}
            >
              Tours
            </Link>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}>/</span>
            <span
              className="text-[var(--primary-black)]"
              style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}
            >
              {tour.title}
            </span>
          </nav>

          {/* Tour Overview */}
          <div className="mb-16 md:mb-20 lg:mb-24" data-aos="fade-up">
            <TourOverview tour={tour} />
          </div>

          {/* Tour Highlights */}
          {tour.highlights && tour.highlights.length > 0 && (
            <div className="mb-16 md:mb-20 lg:mb-24" data-aos="fade-up" data-aos-delay="100">
              <h2
                className="text-[var(--text-4xl)] md:text-[var(--text-5xl)] font-serif font-bold text-[var(--primary-black)] mb-8 md:mb-10 lg:mb-12"
                style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
              >
                Tour Highlights
              </h2>
              <div className="tour-highlights-grid grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {tour.highlights.map((highlight, index) => (
                  <div
                    key={index}
                    className="tour-highlight-item flex items-start gap-4 p-4 md:p-6 bg-[var(--off-white)] rounded-xl"
                  >
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--accent-orange)] flex items-center justify-center mt-1">
                      <svg
                        className="w-4 h-4 text-white"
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
                    <p
                      className="text-[var(--primary-black)]"
                      style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-base)', lineHeight: 'var(--leading-relaxed)' }}
                    >
                      {highlight}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Itinerary */}
          {tour.itinerary && tour.itinerary.length > 0 && (
            <div className="mb-16 md:mb-20 lg:mb-24" data-aos="fade-up" data-aos-delay="200">
              <TourItinerary itinerary={tour.itinerary} />
            </div>
          )}

          {/* Included/Excluded */}
          <div className="mb-16 md:mb-20 lg:mb-24" data-aos="fade-up" data-aos-delay="300">
            <TourIncluded tour={tour} />
          </div>

          {/* Map */}
          {tour.mapCoordinates && tour.mapCoordinates.length > 0 && (
            <div className="mb-16 md:mb-20 lg:mb-24" data-aos="fade-up" data-aos-delay="400">
              <TourMap coordinates={tour.mapCoordinates} tourTitle={tour.title} />
            </div>
          )}
        </div>
      </section>

      {/* Related Tours */}
      <section className="tour-detail-related-section section bg-[var(--off-white)] py-20 md:py-24 lg:py-32">
        <div className="container mx-auto px-6 md:px-10 lg:px-20">
          <RelatedTours currentTourId={tour.id} region={tour.region} />
        </div>
      </section>
    </MainLayout>
  );
}

