'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/MainLayout';

interface Article {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  featured?: boolean;
}

const articles: Article[] = [
  {
    id: '1',
    title: '10 Hidden Gems in Japan You Must Visit',
    excerpt: 'Discover the lesser-known destinations that offer authentic Japanese experiences away from the crowds.',
    image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=2070&auto=format&fit=crop',
    category: 'Destinations',
    author: 'Sarah Johnson',
    date: 'March 15, 2024',
    readTime: '5 min read',
    featured: true,
  },
  {
    id: '2',
    title: 'The Ultimate Guide to Luxury Safari Experiences',
    excerpt: 'Everything you need to know about planning the perfect luxury safari adventure in Africa.',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2068&auto=format&fit=crop',
    category: 'Adventure',
    author: 'Michael Chen',
    date: 'March 10, 2024',
    readTime: '7 min read',
    featured: true,
  },
  {
    id: '3',
    title: 'Best Time to Visit the Maldives',
    excerpt: 'Learn about the ideal seasons, weather patterns, and what to expect during your Maldivian escape.',
    image: 'https://images.unsplash.com/photo-1542202229-7d93c33f5d04?q=80&w=2070&auto=format&fit=crop',
    category: 'Travel Tips',
    author: 'Emma Williams',
    date: 'March 5, 2024',
    readTime: '4 min read',
  },
  {
    id: '4',
    title: 'Culinary Journeys: A Food Lover\'s Guide to Italy',
    excerpt: 'Explore the regional cuisines, local markets, and must-try dishes across Italy\'s diverse regions.',
    image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?q=80&w=2070&auto=format&fit=crop',
    category: 'Culture',
    author: 'David Martinez',
    date: 'February 28, 2024',
    readTime: '6 min read',
  },
  {
    id: '5',
    title: 'Sustainable Travel: How to Explore Responsibly',
    excerpt: 'Practical tips for reducing your environmental impact while still enjoying incredible travel experiences.',
    image: 'https://images.unsplash.com/photo-1531168556467-80aace0d0144?q=80&w=2074&auto=format&fit=crop',
    category: 'Travel Tips',
    author: 'Sophie Anderson',
    date: 'February 20, 2024',
    readTime: '5 min read',
  },
  {
    id: '6',
    title: 'Photography Tips for Travel Enthusiasts',
    excerpt: 'Capture stunning travel memories with these professional photography techniques and composition tips.',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ba6f60060?q=80&w=2070&auto=format&fit=crop',
    category: 'Travel Tips',
    author: 'James Thompson',
    date: 'February 15, 2024',
    readTime: '8 min read',
  },
  {
    id: '7',
    title: 'Luxury Resorts: What Makes Them Special',
    excerpt: 'Discover the defining features of world-class luxury resorts and what to look for when choosing one.',
    image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2070&auto=format&fit=crop',
    category: 'Luxury',
    author: 'Sarah Johnson',
    date: 'February 10, 2024',
    readTime: '6 min read',
  },
  {
    id: '8',
    title: 'Adventure Activities for Thrill Seekers',
    excerpt: 'From mountain climbing to deep-sea diving, explore the world\'s most exhilarating adventure activities.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop',
    category: 'Adventure',
    author: 'Sophie Anderson',
    date: 'February 5, 2024',
    readTime: '7 min read',
  },
];

const categories = ['All', 'Destinations', 'Adventure', 'Travel Tips', 'Culture', 'Luxury'];

export default function InspirationPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const featuredArticles = articles.filter(article => article.featured);
  const filteredArticles = selectedCategory === 'All'
    ? articles.filter(article => !article.featured)
    : articles.filter(article => !article.featured && article.category === selectedCategory);

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] md:min-h-[60vh] lg:min-h-[70vh] flex items-center justify-center overflow-hidden inspiration-page-header">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1501785888041-af3ba6f60060?q=80&w=2070&auto=format&fit=crop"
            alt="Travel Inspiration"
            fill
            className="object-cover parallax-bg"
            priority
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10 lg:px-20 text-center inspiration-header-content">
          <h1
            className="text-[var(--text-5xl)] md:text-[4rem] lg:text-[5rem] xl:text-[6rem] font-serif font-bold text-white mb-6 md:mb-8 drop-shadow-lg"
            style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
            data-aos="fade-up"
          >
            Travel Inspiration
          </h1>
          <p
            className="text-white text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto drop-shadow-md"
            style={{ fontFamily: 'var(--font-sans)', lineHeight: 'var(--leading-relaxed)' }}
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Stories, tips, and guides to inspire your next adventure
          </p>
        </div>
      </section>

      {/* Featured Articles Carousel */}
      {featuredArticles.length > 0 && (
        <section className="section bg-white py-16 md:py-20 lg:py-24 inspiration-featured-section">
          <div className="container mx-auto px-6 md:px-10 lg:px-20">
            <h2
              className="inspiration-featured-title text-[var(--text-4xl)] md:text-[var(--text-5xl)] font-serif font-bold text-[var(--primary-black)] mb-8 md:mb-10 lg:mb-12 text-center"
              style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
              data-aos="fade-up"
            >
              Featured Stories
            </h2>
            <div className="inspiration-featured-grid grid grid-cols-1 md:grid-cols-2">
              {featuredArticles.map((article, index) => (
                <Link
                  key={article.id}
                  href={`/inspiration/${article.id}`}
                  className="inspiration-featured-card group"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="inspiration-featured-image relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-lg mb-6">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
                      <span className="inline-block px-3 py-1 bg-[var(--accent-orange)] rounded-full text-sm font-semibold mb-3">
                        {article.category}
                      </span>
                      <h3
                        className="text-2xl md:text-3xl font-serif font-bold mb-2 group-hover:text-[var(--accent-orange)] transition-colors duration-300"
                        style={{ fontFamily: 'var(--font-serif)' }}
                      >
                        {article.title}
                      </h3>
                    </div>
                  </div>
                  <div className="inspiration-featured-content">
                    <p
                      className="text-[var(--warm-grey)] text-[var(--text-base)] mb-4 line-clamp-2"
                      style={{ fontFamily: 'var(--font-sans)' }}
                    >
                      {article.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-[var(--warm-grey)]">
                      <span style={{ fontFamily: 'var(--font-sans)' }}>{article.author}</span>
                      <span>•</span>
                      <span style={{ fontFamily: 'var(--font-sans)' }}>{article.date}</span>
                      <span>•</span>
                      <span style={{ fontFamily: 'var(--font-sans)' }}>{article.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Articles Section */}
      <section className="section bg-[var(--off-white)] py-16 md:py-20 lg:py-24 inspiration-articles-section">
        <div className="container mx-auto px-6 md:px-10 lg:px-20">
          {/* Category Filters */}
          <div className="inspiration-filters-wrapper mb-12 md:mb-16" data-aos="fade-up">
            <div className="inspiration-filters flex flex-wrap gap-4 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`inspiration-filter-button px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-[var(--accent-orange)] text-white'
                      : 'bg-white text-[var(--primary-black)] hover:bg-[var(--off-white)]'
                  }`}
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Articles Grid */}
          {filteredArticles.length > 0 ? (
            <div className="inspiration-articles-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article, index) => (
                <Link
                  key={article.id}
                  href={`/inspiration/${article.id}`}
                  className="inspiration-article-card group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300"
                  data-aos="fade-up"
                  data-aos-delay={index * 50}
                >
                  <div className="inspiration-article-image relative h-[250px] md:h-[300px]">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="inspiration-article-content">
                    <span className="inline-block px-3 py-1 bg-[var(--accent-orange)]/10 text-[var(--accent-orange)] rounded-full text-sm font-semibold mb-4">
                      {article.category}
                    </span>
                    <h3
                      className="text-xl md:text-2xl font-serif font-bold text-[var(--primary-black)] mb-3 group-hover:text-[var(--accent-orange)] transition-colors duration-300"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      {article.title}
                    </h3>
                    <p
                      className="text-[var(--warm-grey)] text-sm md:text-base mb-4 line-clamp-2"
                      style={{ fontFamily: 'var(--font-sans)' }}
                    >
                      {article.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-xs md:text-sm text-[var(--warm-grey)]">
                      <span style={{ fontFamily: 'var(--font-sans)' }}>{article.author}</span>
                      <span>•</span>
                      <span style={{ fontFamily: 'var(--font-sans)' }}>{article.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="inspiration-empty-state text-center py-20 md:py-32">
              <p
                className="text-[var(--warm-grey)] text-lg"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                No articles found in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </MainLayout>
  );
}

