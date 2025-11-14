'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/MainLayout';

interface Article {
  id: string;
  title: string;
  content: string;
  image: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  featured?: boolean;
}

const getArticleData = (id: string): Article | null => {
  const articles: Article[] = [
    {
      id: '1',
      title: '10 Hidden Gems in Japan You Must Visit',
      content: `
        <p>Japan is a country that never fails to amaze travelers with its perfect blend of ancient traditions and cutting-edge modernity. While cities like Tokyo and Kyoto are must-visit destinations, there are countless hidden gems waiting to be discovered by the intrepid traveler.</p>
        
        <h2>1. Takayama - The Little Kyoto</h2>
        <p>Nestled in the Japanese Alps, Takayama offers a glimpse into old Japan. The beautifully preserved old town, with its traditional wooden houses and sake breweries, feels like stepping back in time. Don't miss the morning markets and the stunning Hida Folk Village.</p>
        
        <h2>2. Naoshima - Art Island</h2>
        <p>This small island in the Seto Inland Sea has been transformed into an open-air contemporary art museum. With works by Yayoi Kusama, James Turrell, and other renowned artists, Naoshima is a paradise for art lovers.</p>
        
        <h2>3. Yakushima - Ancient Forest</h2>
        <p>A UNESCO World Heritage site, Yakushima is home to ancient cedar trees, some over 1,000 years old. The mystical forests inspired the setting for Studio Ghibli's "Princess Mononoke."</p>
        
        <h2>4. Kanazawa - Samurai Culture</h2>
        <p>Often called "Little Kyoto," Kanazawa escaped bombing during WWII, preserving its historic districts. Explore samurai residences, geisha districts, and one of Japan's most beautiful gardens.</p>
        
        <h2>5. Shikoku - The Pilgrimage Island</h2>
        <p>Shikoku offers the famous 88-temple pilgrimage route, stunning natural scenery, and some of Japan's best udon noodles. It's perfect for those seeking a more spiritual and authentic experience.</p>
      `,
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
      content: `
        <p>A luxury safari is more than just a wildlife viewing experience—it's an immersive journey into the heart of Africa's most spectacular landscapes, combined with world-class accommodations and personalized service.</p>
        
        <h2>Choosing Your Destination</h2>
        <p>From the Serengeti's great migration to Botswana's Okavango Delta, each safari destination offers unique experiences. Consider the time of year, wildlife you want to see, and the type of experience you're seeking.</p>
        
        <h2>Luxury Accommodations</h2>
        <p>Modern safari lodges combine rustic charm with five-star amenities. Think private plunge pools, gourmet dining, and expert guides who share their deep knowledge of the bush.</p>
        
        <h2>What to Expect</h2>
        <p>Early morning and late afternoon game drives offer the best wildlife viewing opportunities. Between drives, enjoy spa treatments, cultural visits, or simply relax and soak in the incredible surroundings.</p>
      `,
      image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2068&auto=format&fit=crop',
      category: 'Adventure',
      author: 'Michael Chen',
      date: 'March 10, 2024',
      readTime: '7 min read',
      featured: true,
    },
    // Add more articles as needed
  ];
  
  return articles.find(article => article.id === id) || null;
};

interface ArticleDetailPageProps {
  params: {
    id: string;
  };
}

export default function ArticleDetailPage({ params }: ArticleDetailPageProps) {
  const article = getArticleData(params.id);

  if (!article) {
    return (
      <MainLayout>
        <div className="section bg-[var(--off-white)] py-20 md:py-24 lg:py-32">
          <div className="container mx-auto px-6 md:px-10 lg:px-20 text-center">
            <h1
              className="text-[var(--text-4xl)] md:text-[var(--text-5xl)] font-serif font-bold text-[var(--primary-black)] mb-6"
              style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
            >
              Article Not Found
            </h1>
            <p
              className="text-[var(--warm-grey)] mb-8"
              style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-lg)' }}
            >
              The article you're looking for doesn't exist.
            </p>
            <Link
              href="/inspiration"
              className="inline-block px-8 py-4 bg-[var(--accent-orange)] text-white font-semibold rounded-xl hover:bg-[var(--accent-orange-hover)] transition-all duration-300"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Back to Inspiration
            </Link>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center justify-center overflow-hidden inspiration-detail-hero">
        <div className="absolute inset-0 z-0">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover"
            priority
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-10 lg:px-20 text-center inspiration-detail-header-content">
          <span
            className="inline-block px-4 py-2 bg-[var(--accent-orange)] rounded-full text-white font-semibold mb-4"
            style={{ fontFamily: 'var(--font-sans)' }}
            data-aos="fade-up"
          >
            {article.category}
          </span>
          <h1
            className="text-[var(--text-4xl)] md:text-[4rem] lg:text-[5rem] font-serif font-bold text-white mb-6 md:mb-8 drop-shadow-lg"
            style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {article.title}
          </h1>
          <div className="flex items-center justify-center gap-4 text-white/90" data-aos="fade-up" data-aos-delay="200">
            <span style={{ fontFamily: 'var(--font-sans)' }}>{article.author}</span>
            <span>•</span>
            <span style={{ fontFamily: 'var(--font-sans)' }}>{article.date}</span>
            <span>•</span>
            <span style={{ fontFamily: 'var(--font-sans)' }}>{article.readTime}</span>
          </div>
        </div>
      </section>

      {/* Breadcrumbs */}
      <div className="bg-white inspiration-detail-breadcrumbs">
        <div className="container mx-auto px-6 md:px-10 lg:px-20">
          <nav
            className="flex items-center gap-2 text-[var(--warm-grey)] py-4"
            aria-label="Breadcrumb"
            data-aos="fade-up"
          >
            <Link
              href="/"
              className="hover:text-[var(--accent-orange)] transition-colors duration-300"
              style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}
            >
              Home
            </Link>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}>/</span>
            <Link
              href="/inspiration"
              className="hover:text-[var(--accent-orange)] transition-colors duration-300"
              style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}
            >
              Inspiration
            </Link>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}>/</span>
            <span
              className="text-[var(--primary-black)]"
              style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}
            >
              {article.title}
            </span>
          </nav>
        </div>
      </div>

      {/* Article Content */}
      <article className="section bg-white py-16 md:py-20 lg:py-24 inspiration-detail-content">
        <div className="container mx-auto px-6 md:px-10 lg:px-20">
          <div className="max-w-4xl mx-auto">
            <div
              className="prose prose-lg max-w-none inspiration-article-content"
              dangerouslySetInnerHTML={{ __html: article.content }}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'var(--text-lg)',
                lineHeight: 'var(--leading-relaxed)',
                color: 'var(--warm-grey)',
              }}
              data-aos="fade-up"
            />
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="section bg-[var(--off-white)] py-16 md:py-20 lg:py-24 inspiration-related-section">
        <div className="container mx-auto px-6 md:px-10 lg:px-20">
          <h2
            className="text-[var(--text-4xl)] md:text-[var(--text-5xl)] font-serif font-bold text-center text-[var(--primary-black)] mb-12 md:mb-16"
            style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
            data-aos="fade-up"
          >
            More Inspiration
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
            {/* Placeholder for related articles */}
            <div className="text-center py-12">
              <p
                className="text-[var(--warm-grey)]"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                Explore more articles in our Inspiration section
              </p>
              <Link
                href="/inspiration"
                className="inline-block mt-4 px-6 py-3 bg-[var(--accent-orange)] text-white font-semibold rounded-xl hover:bg-[var(--accent-orange-hover)] transition-all duration-300"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                View All Articles
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

