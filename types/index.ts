/**
 * TypeScript type definitions
 */

export interface Tour {
  id: string;
  title: string;
  description: string;
  price: number;
  duration: string;
  groupSize: string;
  image: string;
  images?: string[];
  region: string;
  style: string;
  featured?: boolean;
  itinerary?: ItineraryDay[];
  highlights?: string[];
  included?: string[];
  excluded?: string[];
  mapCoordinates?: [number, number][];
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  image?: string;
}

export interface Destination {
  id: string;
  name: string;
  description: string;
  image: string;
  region: string;
  coordinates?: [number, number];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
  avatar?: string;
}

