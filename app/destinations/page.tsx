'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/MainLayout';
import { Destination } from '@/types';

// Sample destination data - in production, this would come from an API
const destinations: Destination[] = [
  {
    id: 'japan',
    name: 'Japan',
    description: 'Experience the perfect blend of ancient traditions and modern innovation. From cherry blossom season to bustling Tokyo streets, discover the Land of the Rising Sun.',
    image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=2070&auto=format&fit=crop',
    region: 'Asia',
    coordinates: [35.6762, 139.6503], // Tokyo
  },
  {
    id: 'italy',
    name: 'Italy',
    description: 'Coastal elegance meets rich history. Explore the Amalfi Coast, Tuscany vineyards, and historic cities that have inspired artists for centuries.',
    image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?q=80&w=2070&auto=format&fit=crop',
    region: 'Europe',
    coordinates: [41.9028, 12.4964], // Rome
  },
  {
    id: 'iceland',
    name: 'Iceland',
    description: 'Land of fire and ice. Witness the Northern Lights, explore glaciers, and relax in geothermal hot springs in this Nordic paradise.',
    image: 'https://images.unsplash.com/photo-1531168556467-80aace0d0144?q=80&w=2074&auto=format&fit=crop',
    region: 'Europe',
    coordinates: [64.1466, -21.9426], // Reykjavik
  },
  {
    id: 'kenya',
    name: 'Kenya',
    description: 'Safari adventures in the heart of Africa. Experience the Great Migration, witness the Big Five, and immerse yourself in Maasai culture.',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2068&auto=format&fit=crop',
    region: 'Africa',
    coordinates: [-1.2921, 36.8219], // Nairobi
  },
  {
    id: 'bali',
    name: 'Bali',
    description: 'Tropical paradise with ancient temples, lush rice terraces, and pristine beaches. Find your zen in this Indonesian island gem.',
    image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2070&auto=format&fit=crop',
    region: 'Asia',
    coordinates: [-8.3405, 115.0920], // Denpasar
  },
  {
    id: 'switzerland',
    name: 'Switzerland',
    description: 'Alpine beauty and precision. From the Matterhorn to charming villages, experience the best of Swiss hospitality and natural wonders.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop',
    region: 'Europe',
    coordinates: [46.5197, 6.6323], // Lausanne
  },
  {
    id: 'greece',
    name: 'Greece',
    description: 'Ancient history meets stunning coastlines. Explore the Acropolis, sail the Aegean, and discover the birthplace of Western civilization.',
    image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=2070&auto=format&fit=crop',
    region: 'Europe',
    coordinates: [37.9838, 23.7275], // Athens
  },
  {
    id: 'maldives',
    name: 'Maldives',
    description: 'Ultimate luxury in overwater bungalows. Crystal-clear waters, pristine beaches, and world-class diving await in this tropical paradise.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop',
    region: 'Asia',
    coordinates: [4.1755, 73.5093], // Male
  },
  {
    id: 'peru',
    name: 'Peru',
    description: 'Machu Picchu and ancient Incan culture. Trek through the Andes, explore the Sacred Valley, and discover one of the world\'s greatest wonders.',
    image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=2070&auto=format&fit=crop',
    region: 'South America',
    coordinates: [-13.1631, -72.5450], // Machu Picchu
  },
];

export default function DestinationsPage() {
  return (
    <MainLayout>
      {/* Page Header */}
      <section className="relative min-h-[50vh] md:min-h-[60vh] lg:min-h-[65vh] flex items-center justify-center overflow-hidden destinations-page-header">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2070&auto=format&fit=crop"
            alt="Destinations"
            fill
            className="object-cover parallax-bg"
            priority
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10 lg:px-20 text-center destinations-header-content">
          <h1
            className="text-[var(--text-5xl)] md:text-[4rem] lg:text-[5rem] xl:text-[6rem] font-serif font-bold text-white mb-6 md:mb-8 drop-shadow-lg"
            style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
            data-aos="fade-up"
          >
            Explore Destinations
          </h1>
          <p
            className="text-white text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto drop-shadow-md"
            style={{ fontFamily: 'var(--font-sans)', lineHeight: 'var(--leading-relaxed)' }}
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Discover extraordinary places around the world, each offering unique experiences and unforgettable memories
          </p>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="section bg-white py-20 md:py-24 lg:py-32 destinations-listing-section">
        <div className="container mx-auto px-6 md:px-10 lg:px-20">
          <div className="destinations-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
            {destinations.map((destination, index) => (
              <Link
                key={destination.id}
                href={`/destinations/${destination.id}`}
                className="destination-card group relative h-96 md:h-[450px] lg:h-[500px] rounded-2xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.15)] transition-all duration-500 hover:-translate-y-2"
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
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30 group-hover:from-black/90 group-hover:via-black/60 transition-all duration-500" />
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end items-center text-center text-white z-10 p-8 md:p-10 lg:p-12">
                  <h3
                    className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-3 md:mb-4 transform translate-y-0 group-hover:-translate-y-2 transition-transform duration-500"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {destination.name}
                  </h3>
                  <p
                    className="text-base md:text-lg lg:text-xl opacity-90 mb-4 md:mb-6 transform translate-y-0 group-hover:-translate-y-2 transition-transform duration-500"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {destination.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm md:text-base opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 font-semibold">
                    <span>Explore</span>
                    <span>→</span>
                  </div>
                </div>

                {/* Region Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                  <span
                    className="text-sm font-semibold text-[var(--primary-black)]"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {destination.region}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

