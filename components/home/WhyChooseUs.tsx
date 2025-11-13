'use client';

import React from 'react';
import Image from 'next/image';

const uspItems = [
  {
    id: 1,
    title: 'Bespoke Itineraries',
    description: 'Every journey crafted uniquely for you',
    icon: '✈️',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=2030&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Expert Travel Designers',
    description: 'Work with our team of travel specialists',
    icon: '🎯',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Luxury Accommodations',
    description: 'Stay at the world\'s finest hotels and resorts',
    icon: '🏨',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 4,
    title: '24/7 Support',
    description: 'Round-the-clock assistance during your journey',
    icon: '📞',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop',
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="section bg-[var(--off-white)] py-20 md:py-24 lg:py-32">
      <div className="container mx-auto px-6 md:px-10 lg:px-20">
        <h2
          className="text-[var(--text-5xl)] md:text-[var(--text-6xl)] lg:text-[4.5rem] font-serif font-bold text-center text-[var(--primary-black)]"
          style={{ 
            fontFamily: 'var(--font-serif)', 
            lineHeight: 'var(--leading-tight)',
            marginBottom: '6rem'
          }}
          data-aos="fade-up"
        >
          Why Choose Us
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-12">
          {uspItems.map((item, index) => (
            <div
              key={item.id}
              className="usp-card group bg-white rounded-2xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 flex flex-col"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              {/* Image */}
              <div className="relative h-64 md:h-72 lg:h-80 overflow-hidden bg-gray-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Icon Overlay */}
                <div className="absolute top-4 right-4 w-12 h-12 md:w-14 md:h-14 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-2xl md:text-3xl shadow-lg z-10">
                  {item.icon}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8 lg:p-10 pb-10 md:pb-12 lg:pb-14 flex-1 flex flex-col text-center">
                <h3 
                  className="text-[var(--text-2xl)] md:text-[var(--text-3xl)] font-serif font-bold text-[var(--primary-black)] mb-3 md:mb-4"
                  style={{ 
                    fontFamily: 'var(--font-serif)', 
                    lineHeight: 'var(--leading-tight)',
                    fontSize: 'calc(var(--text-2xl) - 4px)'
                  }}
                >
                  {item.title}
                </h3>
                <p 
                  className="text-[var(--warm-grey)] flex-1"
                  style={{ 
                    fontFamily: 'var(--font-sans)', 
                    lineHeight: 'var(--leading-relaxed)',
                    fontSize: 'calc(var(--text-base) - 3px)'
                  }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
