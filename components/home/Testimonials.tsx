'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import Image from 'next/image';

const testimonials = [
  {
    id: 1,
    quote: 'An absolutely unforgettable journey through the Amalfi Coast. Every detail was perfectly curated, from the private villas to the exclusive dining experiences. This was truly a trip of a lifetime.',
    author: 'Sarah Mitchell',
    location: 'London, UK',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop',
    rating: 5,
    tour: 'Amalfi Coast Luxury Escape',
  },
  {
    id: 2,
    quote: 'The Japanese Cherry Blossom Journey exceeded all expectations. The traditional ryokans, cultural immersion, and attention to detail made this the most authentic travel experience we\'ve ever had.',
    author: 'Michael Chen',
    location: 'New York, USA',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop',
    rating: 5,
    tour: 'Japanese Cherry Blossom Journey',
  },
  {
    id: 3,
    quote: 'Our safari adventure in Kenya was beyond words. Witnessing the great migration from luxury tented camps was a dream come true. The 24/7 support made us feel completely taken care of.',
    author: 'Emma Thompson',
    location: 'Sydney, Australia',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1000&auto=format&fit=crop',
    rating: 5,
    tour: 'Safari Adventure in Kenya',
  },
  {
    id: 4,
    quote: 'Chasing the Northern Lights in Iceland was magical. The hot springs, glaciers, and luxury accommodations created the perfect blend of adventure and comfort. Highly recommend!',
    author: 'David Rodriguez',
    location: 'Barcelona, Spain',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop',
    rating: 5,
    tour: 'Iceland Northern Lights',
  },
  {
    id: 5,
    quote: 'The attention to detail and personalized service was exceptional. Every moment felt carefully planned yet spontaneous. We couldn\'t have asked for a better travel experience.',
    author: 'Jennifer Walsh',
    location: 'Toronto, Canada',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop',
    rating: 5,
    tour: 'Swiss Alps Adventure',
  },
  {
    id: 6,
    quote: 'From start to finish, everything was seamless. The destinations were breathtaking, the accommodations luxurious, and the experiences unforgettable. Worth every penny!',
    author: 'Robert Kim',
    location: 'Seoul, South Korea',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1000&auto=format&fit=crop',
    rating: 5,
    tour: 'Maldives Paradise',
  },
];

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div className="flex gap-1.5 md:gap-2">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-6 h-6 md:w-7 md:h-7 ${
            i < rating
              ? 'text-[var(--accent-orange)] fill-current'
              : 'text-gray-300'
          }`}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};

export const Testimonials: React.FC = () => {
  return (
    <section className="section relative bg-gradient-to-b from-white via-gray-50/30 to-white py-20 md:py-28 lg:py-36 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[var(--accent-orange)]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[var(--accent-orange)]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 md:px-10 lg:px-20 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20" data-aos="fade-up">
          <h2
            className="text-[var(--text-5xl)] md:text-[var(--text-6xl)] lg:text-[4.5rem] font-serif font-bold text-[var(--primary-black)] mb-4"
            style={{
              fontFamily: 'var(--font-serif)',
              lineHeight: 'var(--leading-tight)',
            }}
          >
            Traveller Stories
          </h2>
          <p
            className="text-[var(--warm-grey)] text-[var(--text-lg)] md:text-[var(--text-xl)] max-w-2xl mx-auto"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            Discover what our guests say about their extraordinary journeys with us
          </p>
        </div>

        {/* Testimonials Grid/Swiper */}
        <div className="relative" data-aos="fade-up" data-aos-delay="200">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            centeredSlides={true}
            loop={true}
            speed={600}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={true}
            className="testimonials-swiper-modern"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={testimonial.id}>
                <div
                  className="testimonial-card-modern h-full bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col border border-gray-100 hover:border-[var(--accent-orange)]/20 group mx-auto max-w-2xl"
                  style={{
                    animationDelay: `${index * 100}ms`,
                    padding: '4rem 3rem',
                  }}
                >
                  {/* Quote Icon */}
                  <div className="mb-12 md:mb-16">
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[var(--accent-orange)]/10 flex items-center justify-center group-hover:bg-[var(--accent-orange)]/20 transition-colors duration-300">
                      <svg
                        className="w-7 h-7 md:w-8 md:h-8 text-[var(--accent-orange)]"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.984zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="mb-10 md:mb-12">
                    <StarRating rating={testimonial.rating} />
                  </div>

                  {/* Quote */}
                  <blockquote
                    className="flex-grow mb-12 md:mb-16"
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 'var(--text-lg)',
                      lineHeight: '1.8',
                      color: 'var(--primary-black)',
                    }}
                  >
                    <p className="leading-relaxed tracking-wide">{testimonial.quote}</p>
                  </blockquote>

                  {/* Tour Name */}
                  <div className="mb-12 md:mb-16">
                    <p
                      className="text-[var(--accent-orange)] text-sm font-semibold uppercase tracking-wide"
                      style={{ fontFamily: 'var(--font-sans)' }}
                    >
                      {testimonial.tour}
                    </p>
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-6 md:gap-8 pt-12 md:pt-16 border-t border-gray-100">
                    <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden ring-2 ring-[var(--accent-orange)]/20 group-hover:ring-[var(--accent-orange)]/40 transition-all duration-300 flex-shrink-0">
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.author}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                    <div className="flex-1 min-w-0 space-y-1 md:space-y-2">
                      <p
                        className="font-bold text-[var(--text-base)] md:text-[var(--text-lg)] lg:text-[var(--text-xl)] text-[var(--primary-black)]"
                        style={{ fontFamily: 'var(--font-sans)' }}
                      >
                        {testimonial.author}
                      </p>
                      <p
                        className="text-[var(--warm-grey)] text-sm md:text-[var(--text-base)]"
                        style={{ fontFamily: 'var(--font-sans)' }}
                      >
                        {testimonial.location}
                      </p>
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

