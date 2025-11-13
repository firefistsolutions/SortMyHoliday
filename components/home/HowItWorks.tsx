'use client';

import React from 'react';

const steps = [
  {
    number: '01',
    title: 'Choose Your Style',
    description: 'Browse curated experiences or share your vision with our travel designers',
    icon: '🎨',
  },
  {
    number: '02',
    title: 'Customize Your Journey',
    description: 'Work with our experts to tailor every detail to your preferences',
    icon: '✏️',
  },
  {
    number: '03',
    title: 'Embark & Enjoy',
    description: 'Relax and enjoy your perfectly crafted journey with 24/7 support',
    icon: '🌍',
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section className="section bg-[var(--light-sand)]">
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
          Your Journey in 3 Steps
        </h2>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 lg:gap-20 relative">
            {/* Connection Lines - Desktop Only */}
            <div className="hidden md:block absolute top-32 left-1/3 right-1/3 h-0.5 bg-[var(--accent-orange)]/30" />

            {steps.map((step, index) => (
              <div
                key={step.number}
                className="step relative z-10 text-center"
                data-aos="fade-up"
                data-aos-delay={index * 200}
              >
                {/* Step Number Background */}
                <div className="step-number text-8xl md:text-9xl lg:text-[120px] font-bold text-[var(--accent-orange)] opacity-10 absolute -top-12 left-1/2 transform -translate-x-1/2 -z-10 transition-all duration-500">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="mb-8 md:mb-10 flex justify-center">
                  <div className="w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 bg-white rounded-full flex items-center justify-center text-5xl md:text-6xl shadow-lg hover:scale-110 transition-transform duration-300">
                    {step.icon}
                  </div>
                </div>

                {/* Content */}
                <h3 
                  className="text-[var(--text-3xl)] md:text-[var(--text-4xl)] lg:text-[var(--text-5xl)] font-serif font-bold text-[var(--primary-black)] mb-6"
                  style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
                >
                  {step.title}
                </h3>
                <p 
                  className="text-[var(--warm-grey)] text-[var(--text-base)] md:text-[var(--text-lg)] lg:text-[var(--text-xl)]"
                  style={{ fontFamily: 'var(--font-sans)', lineHeight: 'var(--leading-relaxed)' }}
                >
                  {step.description}
                </p>

                {/* Connector Arrow - Mobile Only */}
                {index < steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-12">
                    <div className="text-[var(--accent-orange)] text-4xl">↓</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

