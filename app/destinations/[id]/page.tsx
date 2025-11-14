'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/MainLayout';
import { Destination, Tour } from '@/types';
import { TourCard } from '@/components/tours/TourCard';
import dynamic from 'next/dynamic';

// Dynamically import MapContainer to avoid SSR issues
const MapContainer = dynamic(() => import('react-leaflet').then((mod) => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then((mod) => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then((mod) => mod.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then((mod) => mod.Popup), { ssr: false });

// Helper component to fit map bounds - must be inside MapContainer
const MapBounds: React.FC<{ coordinates: [number, number] }> = ({ coordinates }) => {
  const [MapHook, setMapHook] = React.useState<any>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    // Dynamically import useMap
    import('react-leaflet').then((mod) => {
      const useMap = mod.useMap;
      
      const BoundsComponent = () => {
        const map = useMap();
        
        useEffect(() => {
          if (map && coordinates) {
            map.setView(coordinates, 6);
          }
        }, [map, coordinates]);
        
        return null;
      };
      
      setMapHook(() => BoundsComponent);
    });
  }, [coordinates]);

  if (!MapHook) return null;
  return <MapHook />;
};

interface DestinationDetailPageProps {
  params: {
    id: string;
  };
}

// Sample destination data - in production, this would come from an API
const getDestinationData = (id: string): Destination | null => {
  const destinations: Destination[] = [
    {
      id: 'japan',
      name: 'Japan',
      description: 'Experience the perfect blend of ancient traditions and modern innovation. From cherry blossom season to bustling Tokyo streets, discover the Land of the Rising Sun. Japan offers a unique cultural experience where centuries-old temples stand alongside cutting-edge technology, and traditional tea ceremonies coexist with vibrant pop culture.',
      image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=2070&auto=format&fit=crop',
      region: 'Asia',
      coordinates: [35.6762, 139.6503],
    },
    {
      id: 'italy',
      name: 'Italy',
      description: 'Coastal elegance meets rich history. Explore the Amalfi Coast, Tuscany vineyards, and historic cities that have inspired artists for centuries. Italy is a feast for the senses, offering world-renowned cuisine, breathtaking architecture, and landscapes that have captivated travelers for generations.',
      image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?q=80&w=2070&auto=format&fit=crop',
      region: 'Europe',
      coordinates: [41.9028, 12.4964],
    },
    {
      id: 'iceland',
      name: 'Iceland',
      description: 'Land of fire and ice. Witness the Northern Lights, explore glaciers, and relax in geothermal hot springs in this Nordic paradise. Iceland\'s dramatic landscapes, from geysers to waterfalls, create an otherworldly experience that feels like stepping into a fantasy realm.',
      image: 'https://images.unsplash.com/photo-1531168556467-80aace0d0144?q=80&w=2074&auto=format&fit=crop',
      region: 'Europe',
      coordinates: [64.1466, -21.9426],
    },
    {
      id: 'kenya',
      name: 'Kenya',
      description: 'Safari adventures in the heart of Africa. Experience the Great Migration, witness the Big Five, and immerse yourself in Maasai culture. Kenya offers unparalleled wildlife viewing opportunities and authentic cultural experiences in one of the world\'s most biodiverse regions.',
      image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2068&auto=format&fit=crop',
      region: 'Africa',
      coordinates: [-1.2921, 36.8219],
    },
    {
      id: 'bali',
      name: 'Bali',
      description: 'Tropical paradise with ancient temples, lush rice terraces, and pristine beaches. Find your zen in this Indonesian island gem. Bali combines spiritual tranquility with natural beauty, offering everything from yoga retreats to world-class surfing.',
      image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2070&auto=format&fit=crop',
      region: 'Asia',
      coordinates: [-8.3405, 115.0920],
    },
    {
      id: 'switzerland',
      name: 'Switzerland',
      description: 'Alpine beauty and precision. From the Matterhorn to charming villages, experience the best of Swiss hospitality and natural wonders. Switzerland offers pristine mountain landscapes, world-class skiing, and a culture of excellence in everything from chocolate to timepieces.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop',
      region: 'Europe',
      coordinates: [46.5197, 6.6323],
    },
  ];

  return destinations.find((dest) => dest.id === id) || null;
};

// Get featured tours for a destination
const getFeaturedTours = (region: string): Tour[] => {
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
  ];

  return allTours.filter((tour) => tour.region === region).slice(0, 3);
};

export default function DestinationDetailPage({ params }: DestinationDetailPageProps) {
  const [destination, setDestination] = useState<Destination | null>(null);
  const [featuredTours, setFeaturedTours] = useState<Tour[]>([]);

  useEffect(() => {
    const dest = getDestinationData(params.id);
    setDestination(dest);
    if (dest) {
      setFeaturedTours(getFeaturedTours(dest.region));
    }
  }, [params.id]);

  if (!destination) {
    return (
      <MainLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Destination Not Found</h1>
            <Link href="/destinations" className="text-[var(--accent-orange)] hover:underline">
              Back to Destinations
            </Link>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative min-h-[70vh] md:min-h-[80vh] flex items-center justify-center overflow-hidden destination-detail-hero">
        <div className="absolute inset-0 z-0">
          <Image
            src={destination.image}
            alt={destination.name}
            fill
            className="object-cover"
            priority
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10 lg:px-20 text-center destination-hero-content">
          <h1
            className="text-[var(--text-5xl)] md:text-[4rem] lg:text-[5rem] xl:text-[6rem] font-serif font-bold text-white mb-6 md:mb-8 drop-shadow-lg"
            style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
            data-aos="fade-up"
          >
            {destination.name}
          </h1>
          <p
            className="text-white text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto drop-shadow-md"
            style={{ fontFamily: 'var(--font-sans)', lineHeight: 'var(--leading-relaxed)' }}
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {destination.region}
          </p>
        </div>
      </section>

      {/* Breadcrumbs */}
      <section className="bg-white py-6 md:py-8">
        <div className="container mx-auto px-6 md:px-10 lg:px-20">
          <nav
            className="destination-detail-breadcrumbs flex items-center gap-2 text-[var(--warm-grey)]"
            aria-label="Breadcrumb"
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
              href="/destinations"
              className="hover:text-[var(--accent-orange)] transition-colors duration-300"
              style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}
            >
              Destinations
            </Link>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}>/</span>
            <span
              className="text-[var(--primary-black)]"
              style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}
            >
              {destination.name}
            </span>
          </nav>
        </div>
      </section>

      {/* Overview Section */}
      <section className="section bg-white py-16 md:py-20 lg:py-24 destination-overview-section">
        <div className="container mx-auto px-6 md:px-10 lg:px-20">
          <div className="max-w-4xl mx-auto">
            <h2
              className="text-[var(--text-4xl)] md:text-[var(--text-5xl)] lg:text-[var(--text-6xl)] font-serif font-bold text-[var(--primary-black)] mb-8 md:mb-10 lg:mb-12"
              style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
              data-aos="fade-up"
            >
              About {destination.name}
            </h2>
            <p
              className="text-lg md:text-xl lg:text-2xl text-[var(--warm-grey)] leading-relaxed"
              style={{ fontFamily: 'var(--font-sans)', lineHeight: 'var(--leading-relaxed)' }}
              data-aos="fade-up"
              data-aos-delay="100"
            >
              {destination.description}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Tours Section */}
      {featuredTours.length > 0 && (
        <section className="section bg-[var(--off-white)] py-16 md:py-20 lg:py-24 destination-tours-section">
          <div className="container mx-auto px-6 md:px-10 lg:px-20">
            <h2
              className="text-[var(--text-4xl)] md:text-[var(--text-5xl)] lg:text-[var(--text-6xl)] font-serif font-bold text-center text-[var(--primary-black)] mb-12 md:mb-16 lg:mb-20"
              style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
              data-aos="fade-up"
            >
              Featured Tours in {destination.name}
            </h2>
            <div className="destination-tours-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
              {featuredTours.map((tour, index) => (
                <div key={tour.id} data-aos="fade-up" data-aos-delay={index * 100}>
                  <TourCard tour={tour} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Map Section */}
      {destination.coordinates && (
        <section className="section bg-white py-16 md:py-20 lg:py-24 destination-map-section">
          <div className="container mx-auto px-6 md:px-10 lg:px-20">
            <h2
              className="text-[var(--text-4xl)] md:text-[var(--text-5xl)] lg:text-[var(--text-6xl)] font-serif font-bold text-center text-[var(--primary-black)] mb-12 md:mb-16"
              style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
              data-aos="fade-up"
            >
              Location
            </h2>
            <div className="destination-map-wrapper rounded-2xl overflow-hidden shadow-lg" data-aos="fade-up">
              <div style={{ height: '500px', width: '100%' }}>
                <MapContainer
                  center={destination.coordinates}
                  zoom={6}
                  style={{ height: '100%', width: '100%' }}
                  scrollWheelZoom={false}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={destination.coordinates}>
                    <Popup>{destination.name}</Popup>
                  </Marker>
                  <MapBounds coordinates={destination.coordinates} />
                </MapContainer>
              </div>
            </div>
          </div>
        </section>
      )}
    </MainLayout>
  );
}

