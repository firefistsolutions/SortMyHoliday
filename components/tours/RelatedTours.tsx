'use client';

import React from 'react';
import { TourCard } from './TourCard';
import { Tour } from '@/types';

// Sample related tours - in production, this would come from an API
const getRelatedTours = (currentTourId: string, region: string): Tour[] => {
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
  ];

  return allTours
    .filter(tour => tour.id !== currentTourId && tour.region === region)
    .slice(0, 3);
};

interface RelatedToursProps {
  currentTourId: string;
  region: string;
}

export const RelatedTours: React.FC<RelatedToursProps> = ({ currentTourId, region }) => {
  const relatedTours = getRelatedTours(currentTourId, region);

  if (relatedTours.length === 0) return null;

  return (
    <div className="related-tours-wrapper">
      <h2
        className="related-tours-title text-[var(--text-4xl)] md:text-[var(--text-5xl)] lg:text-[4.5rem] font-serif font-bold text-center text-[var(--primary-black)] mb-12 md:mb-16 lg:mb-20"
        style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
        data-aos="fade-up"
      >
        Related Tours
      </h2>
      <div className="related-tours-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {relatedTours.map((tour, index) => (
          <TourCard key={tour.id} tour={tour} index={index} />
        ))}
      </div>
    </div>
  );
};

