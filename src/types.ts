/**
 * Shared Type Definitions for Benim Seat Covers
 */

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  description: string;
  category: string;
  brand: string;
  vehicleModels: string[]; // e.g. ["Model Y", "Model 3"]
  vehicleYears: string[]; // e.g. ["2022", "2023", "2024", "2025", "2026"]
  material: string;
  colors: string[]; // available colors e.g. ["Onyx Black", "Saddle Brown", "Alabaster White"]
  mrp: number; // Max Retail Price
  offerPrice?: number; // Discounted Price
  stock: number;
  warranty: string; // e.g. "3 Years" or "5 Years"
  featured: boolean;
  trending: boolean;
  status: 'active' | 'hidden';
  rating: number;
  reviewsCount: number;
  specifications: { key: string; value: string }[];
  seoTitle?: string;
  seoDescription?: string;
  metaKeywords?: string;
  galleryImages: string[];
  productVideo?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface Brand {
  id: string;
  name: string;
  logoUrl?: string;
}

export interface VehicleModel {
  id: string;
  brandId: string;
  brandName: string;
  name: string;
  years: string[];
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  couponCode: string;
  expiryDate: string;
  bannerUrl: string;
  active: boolean;
  displayLocation: 'homepage' | 'popup' | 'product_page' | 'offers_page' | 'hero_banner';
}

export interface Video {
  id: string;
  title: string;
  description: string;
  videoUrl: string; // Cloudinary, YouTube or Vimeo Link
  thumbnailUrl: string;
  category: 'installation' | 'review' | 'demo' | 'tour';
  duration: string; // e.g. "5:20"
  featuredOnHome: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  type: 'image' | 'video';
  mediaUrl: string;
  category: 'before_after' | 'luxury' | 'installation' | 'customer_cars';
}

export interface Testimonial {
  id: string;
  customerName: string;
  customerImage?: string;
  rating: number;
  comment: string;
  vehicle: string; // e.g. "Tesla Model Y"
  approved: boolean;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  sortOrder: number;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  vehicleBrand: string;
  vehicleModel: string;
  vehicleYear: string;
  message: string;
  materialInterest?: string;
  colorInterest?: string;
  status: 'pending' | 'contacted' | 'completed';
  createdAt: string;
  assignedTo?: string;
  notes?: string;
}

export interface HomepageCMS {
  heroTitle: string;
  heroSubtitle: string;
  heroButtonText: string;
  heroImages: string[];
  whyChooseUs: { title: string; description: string; icon: string }[];
  statistics: { label: string; value: string; suffix: string }[];
}

export interface AboutPageCMS {
  story: string;
  mission: string;
  vision: string;
  timeline: { year: string; title: string; description: string }[];
  achievements: { title: string; count: string }[];
}

export interface ContactCMS {
  email: string;
  phone: string;
  whatsApp: string;
  address: string;
  googleMapEmbedUrl: string;
  businessHours: { days: string; hours: string }[];
  socialLinks: { platform: string; url: string }[];
}

export interface SEOSettings {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  openGraphImage?: string;
  schemaMarkup?: string;
  robotsText?: string;
}

export interface DatabaseState {
  users: User[];
  products: Product[];
  categories: Category[];
  brands: Brand[];
  models: VehicleModel[];
  offers: Offer[];
  videos: Video[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  inquiries: Inquiry[];
  cms: {
    homepage: HomepageCMS;
    about: AboutPageCMS;
    contact: ContactCMS;
    seo: SEOSettings;
  };
}
