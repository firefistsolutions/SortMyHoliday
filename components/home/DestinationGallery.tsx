'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const destinations = [
  {
    id: 1,
    name: 'Japan',
    description: 'Cherry Blossom Season',
    image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=2070&auto=format&fit=crop',
    href: '/destinations/japan',
  },
  {
    id: 2,
    name: 'Italy',
    description: 'Coastal Elegance',
    image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?q=80&w=2070&auto=format&fit=crop',
    href: '/destinations/italy',
  },
  {
    id: 3,
    name: 'Iceland',
    description: 'Northern Lights',
    image: 'https://images.unsplash.com/photo-1531168556467-80aace0d0144?q=80&w=2074&auto=format&fit=crop',
    href: '/destinations/iceland',
  },
  {
    id: 4,
    name: 'Kenya',
    description: 'Safari Adventures',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2068&auto=format&fit=crop',
    href: '/destinations/kenya',
  },
  {
    id: 5,
    name: 'Bali',
    description: 'Tropical Paradise',
    image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2070&auto=format&fit=crop',
    href: '/destinations/bali',
  },
  {
    id: 6,
    name: 'Switzerland',
    description: 'Alpine Beauty',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop',
    href: '/destinations/switzerland',
  },
];

export const DestinationGallery: React.FC = () => {
  return (
    <section className="section bg-[var(--off-white)] py-20 md:py-24 lg:py-32">
      <div className="container mx-auto px-6 md:px-10 lg:px-20">
        <h2
          className="text-[var(--text-5xl)] md:text-[var(--text-6xl)] lg:text-[4.5rem] font-serif font-bold text-center text-[var(--primary-black)]"
          style={{ 
            fontFamily: 'var(--font-serif)', 
            lineHeight: 'var(--leading-tight)',
            marginBottom: '8rem'
          }}
          data-aos="fade-up"
        >
          Explore Destinations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
          {destinations.map((destination, index) => (
            <Link
              key={destination.id}
              href={destination.href}
              className="gallery-item group relative h-80 md:h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.12)] transition-all duration-300"
              data-aos="zoom-in"
              data-aos-delay={index * 100}
            >
              {/* Image */}
              <div className="absolute inset-0">
                <Image
                  src={destination.image}
                  alt={destination.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20 group-hover:from-black/80 group-hover:via-black/50 transition-all duration-300" />
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 lg:p-10 text-white z-10">
                <h3 
                  className="text-[var(--text-3xl)] md:text-[var(--text-4xl)] font-serif font-bold mb-2 transform translate-y-0 group-hover:-translate-y-1 transition-transform duration-300"
                  style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
                >
                  {destination.name}
                </h3>
                <p 
                  className="text-[var(--text-lg)] md:text-[var(--text-xl)] mb-4 opacity-90 transform translate-y-0 group-hover:-translate-y-1 transition-transform duration-300"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  {destination.description}
                </p>
                <span 
                  className="inline-flex items-center gap-2 text-[var(--text-base)] md:text-[var(--text-lg)] font-semibold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  Discover →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

