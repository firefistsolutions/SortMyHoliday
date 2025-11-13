'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

const featuredTours = [
  {
    id: 1,
    title: 'Amalfi Coast Luxury Escape',
    description: 'Experience Italian coastal elegance with private villas and exclusive experiences',
    price: 3499,
    duration: '7 Days',
    image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?q=80&w=2070&auto=format&fit=crop',
    location: 'Italy',
  },
  {
    id: 2,
    title: 'Japanese Cherry Blossom Journey',
    description: 'Discover the beauty of sakura season with traditional ryokans and cultural immersion',
    price: 4299,
    duration: '10 Days',
    image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=2069&auto=format&fit=crop',
    location: 'Japan',
  },
  {
    id: 3,
    title: 'Safari Adventure in Kenya',
    description: 'Witness the great migration and stay in luxury tented camps',
    price: 5499,
    duration: '12 Days',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2068&auto=format&fit=crop',
    location: 'Kenya',
  },
  {
    id: 4,
    title: 'Iceland Northern Lights',
    description: 'Chase the aurora borealis in luxury with hot springs and glaciers',
    price: 3999,
    duration: '8 Days',
    image: 'https://images.unsplash.com/photo-1531168556467-80aace0d0144?q=80&w=2074&auto=format&fit=crop',
    location: 'Iceland',
  },
];

export const FeaturedPackages: React.FC = () => {
  return (
    <section className="section bg-white py-20 md:py-24 lg:py-32">
      <div className="container mx-auto px-6 md:px-10 lg:px-20">
        {/* Heading */}
        <h2
          className="text-[var(--text-5xl)] md:text-[var(--text-6xl)] lg:text-[4.5rem] font-serif font-bold text-center text-[var(--primary-black)]"
          style={{ 
            fontFamily: 'var(--font-serif)', 
            lineHeight: 'var(--leading-tight)',
            marginBottom: '8rem'
          }}
          data-aos="fade-up"
        >
          Signature Experiences
        </h2>

        {/* Carousel Container */}
        <div className="relative" data-aos="fade-up" data-aos-delay="200">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            loop={false}
            speed={800}
            watchSlidesProgress={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={true}
            breakpoints={{
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
                slidesPerGroup: 2,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 40,
                slidesPerGroup: 3,
              },
            }}
            className="featured-packages-swiper"
          >
            {featuredTours.map((tour) => (
              <SwiperSlide key={tour.id}>
                <div className="tour-card bg-white rounded-2xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
                  {/* Image Section */}
                  <div className="relative h-64 md:h-72 lg:h-80 overflow-hidden bg-gray-100">
                    <Image
                      src={tour.image}
                      alt={tour.title}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    
                    {/* Featured Badge */}
                    <div className="absolute top-4 right-4 bg-[var(--accent-orange)] text-white px-3 py-1.5 rounded-full text-xs md:text-sm font-semibold shadow-lg z-10">
                      Featured
                    </div>
                    
                    {/* Location Label */}
                    <div className="absolute bottom-4 left-4">
                      <p 
                        className="text-white text-base md:text-lg font-medium drop-shadow-lg"
                        style={{ fontFamily: 'var(--font-sans)' }}
                      >
                        {tour.location}
                      </p>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6 md:p-8 lg:p-10 pb-16 md:pb-20 lg:pb-24 flex-1 flex flex-col text-center">
                    {/* Duration */}
                    <div className="mb-3">
                      <span 
                        className="text-[var(--primary-black)]"
                        style={{ 
                          fontFamily: 'var(--font-sans)',
                          fontSize: 'calc(var(--text-sm) - 2px)'
                        }}
                      >
                        {tour.duration}
                      </span>
                    </div>
                    
                    {/* Title */}
                    <h3 
                      className="font-serif font-bold text-[var(--primary-black)] mb-3 md:mb-4"
                      style={{ 
                        fontFamily: 'var(--font-serif)', 
                        lineHeight: 'var(--leading-tight)',
                        fontSize: 'calc(var(--text-2xl) - 3px)'
                      }}
                    >
                      {tour.title}
                    </h3>
                    
                    {/* Description */}
                    <p 
                      className="text-[var(--warm-grey)] mb-6 md:mb-8 flex-1"
                      style={{ 
                        fontFamily: 'var(--font-sans)', 
                        lineHeight: 'var(--leading-relaxed)',
                        fontSize: 'calc(var(--text-base) - 2px)'
                      }}
                    >
                      {tour.description}
                    </p>
                    
                    {/* Price and Button */}
                    <div className="flex flex-col items-center justify-center gap-4 pt-4 border-t border-gray-200/50 mt-auto">
                      <span 
                        className="font-bold text-[var(--accent-orange)]"
                        style={{ 
                          fontFamily: 'var(--font-sans)',
                          fontSize: 'calc(var(--text-xl) - 2px)'
                        }}
                      >
                        From ${tour.price.toLocaleString()}
                      </span>
                      <Link href={`/tours/${tour.id}`}>
                        <Button variant="secondary" size="md">
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};
