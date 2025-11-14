'use client';

import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Thumbs, FreeMode } from 'swiper/modules';
import Image from 'next/image';
import { Tour } from '@/types';

interface TourGalleryProps {
  tour: Tour;
}

export const TourGallery: React.FC<TourGalleryProps> = ({ tour }) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);
  const images = tour.images || [tour.image];

  return (
    <section className="tour-gallery-section relative w-full">
      {/* Main Gallery */}
      <div className="tour-gallery-main relative w-full h-[60vh] md:h-[70vh] lg:h-[80vh]">
        <Swiper
          modules={[Navigation, Thumbs, FreeMode]}
          spaceBetween={0}
          slidesPerView={1}
          navigation={true}
          thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
          className="tour-gallery-main-swiper h-full"
        >
          {images.map((image, index) => (
            <SwiperSlide key={index} className="relative">
              <Image
                src={image}
                alt={`${tour.title} - Image ${index + 1}`}
                fill
                className="object-cover"
                priority={index === 0}
                quality={90}
                sizes="100vw"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Thumbnail Gallery */}
      {images.length > 1 && (
        <div className="tour-gallery-thumbs bg-black/50 py-4 md:py-6">
          <div className="container mx-auto px-6 md:px-10 lg:px-20">
            <Swiper
              modules={[Thumbs, FreeMode]}
              onSwiper={setThumbsSwiper}
              spaceBetween={12}
              slidesPerView={4}
              freeMode={true}
              watchSlidesProgress={true}
              breakpoints={{
                640: {
                  slidesPerView: 5,
                  spaceBetween: 16,
                },
                1024: {
                  slidesPerView: 6,
                  spaceBetween: 20,
                },
              }}
              className="tour-gallery-thumbs-swiper"
            >
              {images.map((image, index) => (
                <SwiperSlide key={index} className="cursor-pointer">
                  <div className="tour-gallery-thumb relative aspect-video rounded-lg overflow-hidden border-2 border-transparent hover:border-[var(--accent-orange)] transition-all duration-300">
                    <Image
                      src={image}
                      alt={`${tour.title} - Thumbnail ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 25vw, (max-width: 1024px) 20vw, 16vw"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}
    </section>
  );
};

