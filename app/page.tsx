import { MainLayout } from '@/components/layout/MainLayout';
import Image from 'next/image';
import Link from 'next/link';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { FeaturedPackages } from '@/components/home/FeaturedPackages';
import { HowItWorks } from '@/components/home/HowItWorks';
import { Testimonials } from '@/components/home/Testimonials';
import { DestinationGallery } from '@/components/home/DestinationGallery';
import { CTASection } from '@/components/home/CTASection';
import { HomePageAnimations } from '@/components/home/HomePageAnimations';
import { AnimatedCar } from '@/components/ui/AnimatedCar';

export default function Home() {
  return (
    <MainLayout>
      <AnimatedCar />
      <HomePageAnimations />
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2070&auto=format&fit=crop"
            alt="Beautiful travel destination"
            fill
            className="hero-bg-image object-cover"
            priority
            quality={90}
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-6 md:px-10 lg:px-20 py-20 md:py-24 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 
              className="hero-title text-[var(--text-6xl)] md:text-[4rem] lg:text-[5rem] xl:text-[6rem] font-serif font-bold text-white mb-8 md:mb-10 lg:mb-12 drop-shadow-lg"
              style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
            >
              Discover Your Next Exceptional Journey
            </h1>
            <p 
              className="hero-subtitle mb-12 md:mb-16 lg:mb-20 max-w-2xl mx-auto drop-shadow-md text-white"
              style={{ 
                fontFamily: 'var(--font-sans)', 
                lineHeight: 'var(--leading-relaxed)',
                fontSize: '34px'
              }}
            >
              Hand-crafted tours, tailored for you
            </p>
            <div className="hero-buttons flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-stretch sm:items-center max-w-md mx-auto">
              <Link
                href="/tours"
                className="hero-cta px-8 py-4 bg-[var(--accent-orange)] text-white font-semibold rounded-lg hover:bg-[var(--accent-orange-hover)] transition-all duration-300 text-[var(--text-base)] md:text-[var(--text-lg)] shadow-[var(--shadow-accent)] hover:shadow-[var(--shadow-accent-hover)] hover:-translate-y-1 text-center flex items-center justify-center"
              >
                Explore Tours
              </Link>
              <Link
                href="/contact"
                className="hero-cta px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-[var(--accent-orange)] transition-all duration-300 text-[var(--text-base)] md:text-[var(--text-lg)] text-center flex items-center justify-center"
              >
                Contact a Designer
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer">
          <span className="text-white text-sm font-medium">Scroll</span>
          <div className="w-px bg-white/60 scroll-indicator-line" />
        </div>
      </section>

      {/* Why Choose Us Section */}
      <WhyChooseUs />

      {/* Featured Packages Section */}
      <FeaturedPackages />

      {/* How It Works Section */}
      <HowItWorks />

      {/* Testimonials Section */}
      <Testimonials />

      {/* Destination Gallery Section */}
      <DestinationGallery />

      {/* CTA + Newsletter Section */}
      <CTASection />
    </MainLayout>
  );
}
