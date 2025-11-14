'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/MainLayout';

export default function AboutPage() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] md:min-h-[60vh] lg:min-h-[70vh] flex items-center justify-center overflow-hidden about-page-header">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=2070&auto=format&fit=crop"
            alt="About Us"
            fill
            className="object-cover parallax-bg"
            priority
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10 lg:px-20 text-center about-header-content">
          <h1
            className="text-[var(--text-5xl)] md:text-[4rem] lg:text-[5rem] xl:text-[6rem] font-serif font-bold text-white mb-6 md:mb-8 drop-shadow-lg"
            style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
            data-aos="fade-up"
          >
            About Sort My Holiday
          </h1>
          <p
            className="text-white text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto drop-shadow-md"
            style={{ fontFamily: 'var(--font-sans)', lineHeight: 'var(--leading-relaxed)' }}
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Crafting extraordinary travel experiences since 2015
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section bg-white py-16 md:py-20 lg:py-24 about-story-section">
        <div className="container mx-auto px-6 md:px-10 lg:px-20">
          <div className="about-story-grid grid grid-cols-1 lg:grid-cols-2 items-center">
            <div className="about-story-content" data-aos="fade-up">
              <h2
                className="about-story-title text-[var(--text-4xl)] md:text-[var(--text-5xl)] font-serif font-bold text-[var(--primary-black)] mb-6 md:mb-8"
                style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
              >
                Our Story
              </h2>
              <div className="about-story-text">
                <p
                  className="text-[var(--warm-grey)] text-[var(--text-lg)] leading-relaxed"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  Founded in 2015, Sort My Holiday began with a simple mission: to transform the way people experience travel. What started as a small team of passionate travelers has grown into a trusted name in luxury travel, serving thousands of clients across the globe.
                </p>
                <p
                  className="text-[var(--warm-grey)] text-[var(--text-lg)] leading-relaxed"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  We believe that every journey should be extraordinary. Our team of travel designers works tirelessly to curate bespoke itineraries that go beyond the ordinary, creating memories that last a lifetime.
                </p>
                <p
                  className="text-[var(--warm-grey)] text-[var(--text-lg)] leading-relaxed"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  From the pristine beaches of the Maldives to the ancient temples of Japan, we've helped travelers discover the world's most beautiful destinations while ensuring every detail is perfectly arranged.
                </p>
              </div>
            </div>
            <div className="about-story-image" data-aos="fade-up" data-aos-delay="100">
              <div className="relative h-[400px] md:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070&auto=format&fit=crop"
                  alt="Our Story"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section bg-[var(--off-white)] py-16 md:py-20 lg:py-24 about-values-section">
        <div className="container mx-auto px-6 md:px-10 lg:px-20">
          <div className="about-values-header text-center mb-12 md:mb-16 lg:mb-20" data-aos="fade-up">
            <h2
              className="about-values-title text-[var(--text-4xl)] md:text-[var(--text-5xl)] font-serif font-bold text-[var(--primary-black)] mb-6 md:mb-8"
              style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
            >
              Our Values
            </h2>
            <p
              className="text-[var(--warm-grey)] text-[var(--text-lg)] max-w-3xl mx-auto"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              The principles that guide everything we do
            </p>
          </div>

          <div className="about-values-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: '✨',
                title: 'Excellence',
                description: 'We strive for perfection in every detail, ensuring that every aspect of your journey exceeds expectations.',
              },
              {
                icon: '🌍',
                title: 'Authenticity',
                description: 'We believe in authentic travel experiences that connect you with local cultures and traditions.',
              },
              {
                icon: '💎',
                title: 'Luxury',
                description: 'We curate luxurious experiences that combine comfort, elegance, and unforgettable moments.',
              },
              {
                icon: '🤝',
                title: 'Trust',
                description: 'Building lasting relationships with our clients through transparency, reliability, and exceptional service.',
              },
              {
                icon: '🎯',
                title: 'Personalization',
                description: 'Every itinerary is tailored to your unique preferences, ensuring a truly personalized travel experience.',
              },
              {
                icon: '🌱',
                title: 'Sustainability',
                description: 'We\'re committed to responsible travel that respects local communities and preserves our planet.',
              },
            ].map((value, index) => (
              <div
                key={value.title}
                className="about-value-card bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="about-value-content">
                  <div className="about-value-icon text-5xl mb-4">{value.icon}</div>
                  <h3
                    className="about-value-title text-2xl font-serif font-bold text-[var(--primary-black)] mb-4"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {value.title}
                  </h3>
                  <p
                    className="about-value-description text-[var(--warm-grey)] leading-relaxed"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section bg-white py-16 md:py-20 lg:py-24 about-mission-section">
        <div className="container mx-auto px-6 md:px-10 lg:px-20">
          <div className="about-mission-wrapper max-w-4xl mx-auto text-center" data-aos="fade-up">
            <h2
              className="about-mission-title text-[var(--text-4xl)] md:text-[var(--text-5xl)] font-serif font-bold text-[var(--primary-black)] mb-6 md:mb-8"
              style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
            >
              Our Mission
            </h2>
            <p
              className="about-mission-text text-[var(--warm-grey)] text-[var(--text-lg)] md:text-xl leading-relaxed mb-8 md:mb-12"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              To inspire and enable extraordinary travel experiences that enrich lives, broaden perspectives, and create lasting memories. We are dedicated to making luxury travel accessible while maintaining the highest standards of service, authenticity, and sustainability.
            </p>
            <div className="about-mission-image relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-lg" data-aos="fade-up" data-aos-delay="100">
              <Image
                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=2070&auto=format&fit=crop"
                alt="Our Mission"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 800px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section bg-[var(--off-white)] py-16 md:py-20 lg:py-24 about-team-section">
        <div className="container mx-auto px-6 md:px-10 lg:px-20">
          <div className="about-team-header text-center mb-12 md:mb-16 lg:mb-20" data-aos="fade-up">
            <h2
              className="about-team-title text-[var(--text-4xl)] md:text-[var(--text-5xl)] font-serif font-bold text-[var(--primary-black)] mb-6 md:mb-8"
              style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
            >
              Meet Our Team
            </h2>
            <p
              className="text-[var(--warm-grey)] text-[var(--text-lg)] max-w-3xl mx-auto"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              The passionate travel experts behind your perfect journey
            </p>
          </div>

          <div className="about-team-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: 'Sarah Johnson',
                role: 'Founder & CEO',
                image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=2070&auto=format&fit=crop',
                bio: 'With over 15 years in luxury travel, Sarah founded Sort My Holiday to create unforgettable experiences.',
              },
              {
                name: 'Michael Chen',
                role: 'Head of Travel Design',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2070&auto=format&fit=crop',
                bio: 'Michael specializes in crafting bespoke itineraries across Asia and the Pacific.',
              },
              {
                name: 'Emma Williams',
                role: 'Customer Experience Director',
                image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop',
                bio: 'Emma ensures every client receives personalized attention and exceptional service.',
              },
              {
                name: 'David Martinez',
                role: 'European Travel Specialist',
                image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop',
                bio: 'David brings deep knowledge of European destinations and luxury accommodations.',
              },
              {
                name: 'Sophie Anderson',
                role: 'Adventure Travel Curator',
                image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2070&auto=format&fit=crop',
                bio: 'Sophie designs thrilling adventure experiences for the most intrepid travelers.',
              },
              {
                name: 'James Thompson',
                role: 'Luxury Partnerships Manager',
                image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=2070&auto=format&fit=crop',
                bio: 'James maintains relationships with the world\'s finest hotels and resorts.',
              },
            ].map((member, index) => (
              <div
                key={member.name}
                className="about-team-card bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="about-team-image relative h-[300px] md:h-[350px]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="about-team-content">
                  <h3
                    className="about-team-name text-xl md:text-2xl font-serif font-bold text-[var(--primary-black)] mb-2"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {member.name}
                  </h3>
                  <p
                    className="about-team-role text-[var(--accent-orange)] font-semibold mb-4"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {member.role}
                  </p>
                  <p
                    className="about-team-bio text-[var(--warm-grey)] text-sm md:text-base leading-relaxed"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-[var(--accent-orange)] py-16 md:py-20 lg:py-24 about-cta-section">
        <div className="container mx-auto px-6 md:px-10 lg:px-20">
          <div className="about-cta-wrapper text-center max-w-4xl mx-auto">
            <h2
              className="about-cta-title text-[var(--text-4xl)] md:text-[var(--text-5xl)] font-serif font-bold text-white mb-6 md:mb-8"
              style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
              data-aos="fade-up"
            >
              Ready to Start Your Journey?
            </h2>
            <p
              className="about-cta-text text-white/90 text-[var(--text-lg)] md:text-xl max-w-2xl mx-auto mb-10 md:mb-12"
              style={{ fontFamily: 'var(--font-sans)', lineHeight: 'var(--leading-relaxed)' }}
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Let our travel designers create a bespoke itinerary tailored to your dreams
            </p>
            <div className="about-cta-button" data-aos="fade-up" data-aos-delay="200">
              <Link href="/contact">
                <button
                  className="px-8 md:px-12 py-4 md:py-5 bg-white text-[var(--accent-orange)] font-semibold rounded-xl hover:bg-[var(--off-white)] transition-all duration-300 text-lg"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  Get in Touch
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

