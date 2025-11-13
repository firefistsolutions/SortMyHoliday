'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export const CTASection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    setEmail('');
    
    // Reset success message after 3 seconds
    setTimeout(() => setIsSuccess(false), 3000);
  };

  return (
    <section className="section bg-[var(--accent-orange)] py-20 md:py-24 lg:py-32">
      <div className="container mx-auto px-6 md:px-10 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* CTA Heading */}
          <h2
            className="text-[var(--text-4xl)] md:text-[var(--text-5xl)] lg:text-[var(--text-6xl)] font-serif font-bold text-white mb-6 md:mb-8"
            style={{ 
              fontFamily: 'var(--font-serif)', 
              lineHeight: 'var(--leading-tight)'
            }}
            data-aos="fade-up"
          >
            Ready to Start Your Journey?
          </h2>
          <p 
            className="text-white/90 text-[var(--text-lg)] md:text-[var(--text-xl)] mb-12 md:mb-16 max-w-2xl mx-auto"
            style={{ 
              fontFamily: 'var(--font-sans)', 
              lineHeight: 'var(--leading-relaxed)'
            }}
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Let our travel designers create a bespoke itinerary tailored to your dreams
          </p>

          {/* CTA Button */}
          <div className="mb-16 md:mb-20" data-aos="fade-up" data-aos-delay="200">
            <Link href="/contact">
              <Button variant="secondary" size="lg">
                Talk to a Designer
              </Button>
            </Link>
          </div>

          {/* Newsletter Section */}
          <div 
            className="border-t border-white/20 pt-12 md:pt-16"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <h3 
              className="text-[var(--text-2xl)] md:text-[var(--text-3xl)] font-serif font-bold text-white mb-4 md:mb-6"
              style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
            >
              Subscribe to Our Newsletter
            </h3>
            <p 
              className="text-white/80 text-[var(--text-base)] md:text-[var(--text-lg)] mb-8"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Get travel inspiration and exclusive offers delivered to your inbox
            </p>
            
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-6 py-4 rounded-lg text-[var(--text-base)] focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300"
                  style={{ fontFamily: 'var(--font-sans)' }}
                />
                <Button 
                  type="submit" 
                  variant="secondary" 
                  size="lg"
                  disabled={isSubmitting || isSuccess}
                >
                  {isSubmitting ? 'Subscribing...' : isSuccess ? 'Subscribed!' : 'Subscribe'}
                </Button>
              </div>
              {isSuccess && (
                <p 
                  className="mt-4 text-white text-[var(--text-sm)]"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  Thank you for subscribing!
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

