export type PropertyType = 'villa' | 'apartment' | 'commercial' | 'land';
export type PropertyStatus = 'sale' | 'rent' | 'featured';

export interface Agent {
  name: string;
  role: string;
  phone: string;
  whatsapp: string;
  image: string;
}

export interface Property {
  id: string;
  title: string;
  type: PropertyType;
  typeArabic: string;
  location: string;
  city: string;
  price: number;
  priceFormatted: string;
  status: PropertyStatus;
  statusArabic: string;
  area: number;
  bedrooms: number;
  bathrooms: number;
  floor?: number;
  yearBuilt?: number;
  description: string;
  images: string[];
  features: string[];
  agent: Agent;
  rating: number;
  reviewsCount: number;
}

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  bullets: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}
