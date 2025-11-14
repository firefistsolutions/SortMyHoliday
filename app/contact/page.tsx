'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/Button';
import { gsap } from '@/lib/animations/gsap-config';
import dynamic from 'next/dynamic';

// Dynamically import MapContainer to avoid SSR issues
const MapContainer = dynamic(() => import('react-leaflet').then((mod) => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then((mod) => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then((mod) => mod.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then((mod) => mod.Popup), { ssr: false });

// Helper component to fit map bounds
const MapBounds: React.FC<{ coordinates: [number, number] }> = ({ coordinates }) => {
  const [MapHook, setMapHook] = React.useState<any>(null);

  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    
    import('react-leaflet').then((mod) => {
      const useMap = mod.useMap;
      
      const BoundsComponent = () => {
        const map = useMap();
        
        React.useEffect(() => {
          if (map && coordinates) {
            map.setView(coordinates, 13);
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

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // Office location coordinates (example: London, UK)
  const officeCoordinates: [number, number] = [51.5074, -0.1278];

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (formData.phone.trim() && !/^[\d\s\-\+\(\)]+$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFocus = (fieldName: string) => {
    setFocusedField(fieldName);
  };

  const handleBlur = (fieldName: string) => {
    setFocusedField(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
        if (!validateForm()) {
          // Shake animation for errors
          const errorFields = Object.keys(errors);
          errorFields.forEach((field) => {
            const input = document.querySelector(`#${field}`);
            if (input) {
              const tl = gsap.timeline();
              tl.to(input, { x: -10, duration: 0.1, ease: 'power2.out' })
                .to(input, { x: 10, duration: 0.1, ease: 'power2.out' })
                .to(input, { x: -10, duration: 0.1, ease: 'power2.out' })
                .to(input, { x: 10, duration: 0.1, ease: 'power2.out' })
                .to(input, { x: 0, duration: 0.1, ease: 'power2.out' });
            }
          });
          return;
        }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    
    // Reset form with animation
    setTimeout(() => {
      gsap.to('.contact-form', {
        opacity: 0,
        y: 20,
        duration: 0.3,
        onComplete: () => {
          setFormData({ name: '', email: '', phone: '', message: '' });
          setErrors({});
          gsap.fromTo('.contact-form', 
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5 }
          );
        },
      });
    }, 3000);
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center overflow-hidden contact-page-header">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2069&auto=format&fit=crop"
            alt="Contact Us"
            fill
            className="object-cover parallax-bg"
            priority
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10 lg:px-20 text-center contact-header-content">
          <h1
            className="text-[var(--text-5xl)] md:text-[4rem] lg:text-[5rem] xl:text-[6rem] font-serif font-bold text-white mb-6 md:mb-8 drop-shadow-lg"
            style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
            data-aos="fade-up"
          >
            Get in Touch
          </h1>
          <p
            className="text-white text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto drop-shadow-md"
            style={{ fontFamily: 'var(--font-sans)', lineHeight: 'var(--leading-relaxed)' }}
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Let's create your perfect travel experience together
          </p>
        </div>
      </section>

      {/* Contact Form & Information Section */}
      <section className="section bg-white py-16 md:py-20 lg:py-24 contact-main-section">
        <div className="container mx-auto px-6 md:px-10 lg:px-20">
          <div className="contact-main-grid grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 lg:gap-20">
            {/* Contact Form */}
            <div className="contact-form-wrapper" data-aos="fade-up">
              <h2
                className="contact-form-title text-[var(--text-4xl)] md:text-[var(--text-5xl)] font-serif font-bold text-[var(--primary-black)] mb-8 md:mb-10 lg:mb-12"
                style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
              >
                Send us a Message
              </h2>
              
              {isSuccess ? (
                <div className="contact-success-message bg-green-50 border border-green-200 rounded-xl p-8 md:p-10 text-center">
                  <div className="text-green-600 text-5xl mb-4">✓</div>
                  <h3
                    className="text-2xl font-serif font-bold text-green-800 mb-2"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    Message Sent!
                  </h3>
                  <p
                    className="text-green-700"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    We'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  {/* Name Field */}
                  <div className="contact-field-wrapper">
                    <label
                      htmlFor="name"
                      className={`contact-label ${
                        focusedField === 'name' || formData.name
                          ? 'contact-label-focused'
                          : 'contact-label-default'
                      }`}
                      style={{ fontFamily: 'var(--font-sans)' }}
                    >
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => handleFocus('name')}
                      onBlur={() => handleBlur('name')}
                      className={`contact-input ${
                        errors.name
                          ? 'contact-input-error'
                          : 'contact-input-default'
                      }`}
                      style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-base)' }}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && (
                      <p
                        id="name-error"
                        className="contact-error-message"
                        style={{ fontFamily: 'var(--font-sans)' }}
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div className="contact-field-wrapper">
                    <label
                      htmlFor="email"
                      className={`contact-label ${
                        focusedField === 'email' || formData.email
                          ? 'contact-label-focused'
                          : 'contact-label-default'
                      }`}
                      style={{ fontFamily: 'var(--font-sans)' }}
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => handleFocus('email')}
                      onBlur={() => handleBlur('email')}
                      className={`contact-input ${
                        errors.email
                          ? 'contact-input-error'
                          : 'contact-input-default'
                      }`}
                      style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-base)' }}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && (
                      <p
                        id="email-error"
                        className="contact-error-message"
                        style={{ fontFamily: 'var(--font-sans)' }}
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone Field */}
                  <div className="contact-field-wrapper">
                    <label
                      htmlFor="phone"
                      className={`contact-label ${
                        focusedField === 'phone' || formData.phone
                          ? 'contact-label-focused'
                          : 'contact-label-default'
                      }`}
                      style={{ fontFamily: 'var(--font-sans)' }}
                    >
                      Phone (Optional)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onFocus={() => handleFocus('phone')}
                      onBlur={() => handleBlur('phone')}
                      className={`contact-input ${
                        errors.phone
                          ? 'contact-input-error'
                          : 'contact-input-default'
                      }`}
                      style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-base)' }}
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                    />
                    {errors.phone && (
                      <p
                        id="phone-error"
                        className="contact-error-message"
                        style={{ fontFamily: 'var(--font-sans)' }}
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div className="contact-field-wrapper">
                    <label
                      htmlFor="message"
                      className={`contact-label ${
                        focusedField === 'message' || formData.message
                          ? 'contact-label-focused'
                          : 'contact-label-default'
                      }`}
                      style={{ fontFamily: 'var(--font-sans)' }}
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => handleFocus('message')}
                      onBlur={() => handleBlur('message')}
                      rows={6}
                      className={`contact-input contact-textarea ${
                        errors.message
                          ? 'contact-input-error'
                          : 'contact-input-default'
                      }`}
                      style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-base)' }}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                    />
                    {errors.message && (
                      <p
                        id="message-error"
                        className="contact-error-message"
                        style={{ fontFamily: 'var(--font-sans)' }}
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full contact-submit-button"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="animate-spin">⏳</span>
                        Sending...
                      </span>
                    ) : (
                      'Send Message'
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Contact Information */}
            <div className="contact-info-wrapper" data-aos="fade-up" data-aos-delay="100">
              <h2
                className="contact-info-title text-[var(--text-4xl)] md:text-[var(--text-5xl)] font-serif font-bold text-[var(--primary-black)] mb-8 md:mb-10 lg:mb-12"
                style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
              >
                Contact Information
              </h2>

              <div className="contact-info-list">
                {/* Address */}
                <div className="contact-info-item">
                  <div className="flex items-start gap-4">
                    <div className="contact-icon-wrapper w-12 h-12 rounded-full bg-[var(--accent-orange)]/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">📍</span>
                    </div>
                    <div>
                      <h3
                        className="text-lg font-semibold text-[var(--primary-black)] mb-2"
                        style={{ fontFamily: 'var(--font-sans)' }}
                      >
                        Office Address
                      </h3>
                      <p
                        className="text-[var(--warm-grey)] leading-relaxed"
                        style={{ fontFamily: 'var(--font-sans)' }}
                      >
                        123 Travel Street<br />
                        London, UK SW1A 1AA
                      </p>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="contact-info-item">
                  <div className="flex items-start gap-4">
                    <div className="contact-icon-wrapper w-12 h-12 rounded-full bg-[var(--accent-orange)]/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">📞</span>
                    </div>
                    <div>
                      <h3
                        className="text-lg font-semibold text-[var(--primary-black)] mb-2"
                        style={{ fontFamily: 'var(--font-sans)' }}
                      >
                        Phone
                      </h3>
                      <a
                        href="tel:+441234567890"
                        className="text-[var(--accent-orange)] hover:text-[var(--accent-orange-hover)] transition-colors duration-300"
                        style={{ fontFamily: 'var(--font-sans)' }}
                      >
                        +44 123 456 7890
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="contact-info-item">
                  <div className="flex items-start gap-4">
                    <div className="contact-icon-wrapper w-12 h-12 rounded-full bg-[var(--accent-orange)]/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">✉️</span>
                    </div>
                    <div>
                      <h3
                        className="text-lg font-semibold text-[var(--primary-black)] mb-2"
                        style={{ fontFamily: 'var(--font-sans)' }}
                      >
                        Email
                      </h3>
                      <a
                        href="mailto:hello@sortmyholiday.com"
                        className="text-[var(--accent-orange)] hover:text-[var(--accent-orange-hover)] transition-colors duration-300"
                        style={{ fontFamily: 'var(--font-sans)' }}
                      >
                        hello@sortmyholiday.com
                      </a>
                    </div>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="contact-info-item">
                  <div className="flex items-start gap-4">
                    <div className="contact-icon-wrapper w-12 h-12 rounded-full bg-[var(--accent-orange)]/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">🕐</span>
                    </div>
                    <div>
                      <h3
                        className="text-lg font-semibold text-[var(--primary-black)] mb-2"
                        style={{ fontFamily: 'var(--font-sans)' }}
                      >
                        Business Hours
                      </h3>
                      <p
                        className="text-[var(--warm-grey)] leading-relaxed"
                        style={{ fontFamily: 'var(--font-sans)' }}
                      >
                        Monday - Friday: 9:00 AM - 6:00 PM<br />
                        Saturday: 10:00 AM - 4:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="contact-social-wrapper">
                <h3
                  className="contact-social-title text-xl font-semibold text-[var(--primary-black)] mb-6"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  Follow Us
                </h3>
                <div className="contact-social-links flex gap-4">
                  {['Facebook', 'Instagram', 'Twitter', 'LinkedIn'].map((social) => (
                    <a
                      key={social}
                      href="#"
                      className="contact-social-link w-12 h-12 rounded-full bg-[var(--off-white)] hover:bg-[var(--accent-orange)] hover:text-white flex items-center justify-center transition-all duration-300"
                      aria-label={social}
                    >
                      <span className="text-lg">{social[0]}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section bg-[var(--off-white)] py-16 md:py-20 lg:py-24 contact-map-section">
        <div className="container mx-auto px-6 md:px-10 lg:px-20">
          <h2
            className="text-[var(--text-4xl)] md:text-[var(--text-5xl)] font-serif font-bold text-center text-[var(--primary-black)] mb-12 md:mb-16"
            style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
            data-aos="fade-up"
          >
            Find Us
          </h2>
          <div className="contact-map-wrapper rounded-2xl overflow-hidden shadow-lg" data-aos="fade-up">
            <div style={{ height: '500px', width: '100%' }}>
              <MapContainer
                center={officeCoordinates}
                zoom={13}
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={false}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={officeCoordinates}>
                  <Popup>
                    <div style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}>
                      <strong>Sort My Holiday</strong>
                      <br />
                      123 Travel Street, London
                    </div>
                  </Popup>
                </Marker>
                <MapBounds coordinates={officeCoordinates} />
              </MapContainer>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

