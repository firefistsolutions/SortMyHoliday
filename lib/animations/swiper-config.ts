/**
 * Swiper.js Configuration
 * Centralized Swiper setup and default configurations
 */

import { SwiperOptions } from 'swiper/types';

export const defaultSwiperConfig: SwiperOptions = {
  speed: 800,
  loop: false,
  spaceBetween: 30,
  slidesPerView: 1,
  breakpoints: {
    768: {
      slidesPerView: 2,
      spaceBetween: 30,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 40,
    },
  },
};

export const carouselSwiperConfig: SwiperOptions = {
  ...defaultSwiperConfig,
  loop: true,
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  pagination: {
    clickable: true,
    dynamicBullets: true,
  },
  navigation: true,
};

export const gallerySwiperConfig: SwiperOptions = {
  speed: 800,
  spaceBetween: 10,
  slidesPerView: 1,
  effect: 'fade',
  fadeEffect: {
    crossFade: true,
  },
  pagination: {
    clickable: true,
  },
  navigation: true,
};

export const testimonialSwiperConfig: SwiperOptions = {
  speed: 800,
  slidesPerView: 1,
  effect: 'fade',
  fadeEffect: {
    crossFade: true,
  },
  autoplay: {
    delay: 6000,
    disableOnInteraction: false,
  },
  pagination: {
    clickable: true,
  },
  navigation: true,
};

