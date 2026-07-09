import fs from 'fs';
import path from 'path';
import { DatabaseState, Product, Offer, Video, GalleryItem, Testimonial, FAQ, Inquiry, Category, Brand, VehicleModel } from '../src/types';

const DB_PATH = path.join(process.cwd(), 'db.json');

// Default premium data
const initialData: DatabaseState = {
  users: [
    {
      id: 'admin-1',
      email: 'admin@benim.com',
      name: 'Benim Admin',
      role: 'admin',
    },
    {
      id: 'fardin-1',
      email: 'fardinshaikh3333@gmail.com', // User email from metadata
      name: 'Fardin Shaikh',
      role: 'admin',
    }
  ],
  categories: [
    { id: 'cat-nappa', name: 'Nappa Leather Series', slug: 'nappa-leather' },
    { id: 'cat-pu', name: 'Premium PU Leather', slug: 'pu-leather' },
    { id: 'cat-fabric', name: 'Ultra-Breathable Fabric', slug: 'fabric' },
    { id: 'cat-alcantara', name: 'Alcantara Sport Series', slug: 'alcantara' },
    { id: 'cat-luxury', name: 'Custom Fit Luxury', slug: 'custom-fit-luxury' },
  ],
  brands: [
    { id: 'b-tesla', name: 'Tesla' },
    { id: 'b-bmw', name: 'BMW' },
    { id: 'b-mercedes', name: 'Mercedes-Benz' },
    { id: 'b-audi', name: 'Audi' },
    { id: 'b-toyota', name: 'Toyota' },
    { id: 'b-honda', name: 'Honda' },
    { id: 'b-hyundai', name: 'Hyundai' },
    { id: 'b-mahindra', name: 'Mahindra' },
    { id: 'b-tata', name: 'Tata' },
    { id: 'b-kia', name: 'Kia' },
  ],
  models: [
    { id: 'm-t-y', brandId: 'b-tesla', brandName: 'Tesla', name: 'Model Y', years: ['2021', '2022', '2023', '2024', '2025', '2026'] },
    { id: 'm-t-3', brandId: 'b-tesla', brandName: 'Tesla', name: 'Model 3', years: ['2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'] },
    { id: 'm-b-3', brandId: 'b-bmw', brandName: 'BMW', name: '3-Series', years: ['2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'] },
    { id: 'm-b-5', brandId: 'b-bmw', brandName: 'BMW', name: '5-Series', years: ['2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'] },
    { id: 'm-m-c', brandId: 'b-mercedes', brandName: 'Mercedes-Benz', name: 'C-Class', years: ['2020', '2021', '2022', '2023', '2024', '2025', '2026'] },
    { id: 'm-m-e', brandId: 'b-mercedes', brandName: 'Mercedes-Benz', name: 'E-Class', years: ['2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'] },
    { id: 'm-a-a4', brandId: 'b-audi', brandName: 'Audi', name: 'A4', years: ['2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'] },
    { id: 'm-a-q5', brandId: 'b-audi', brandName: 'Audi', name: 'Q5', years: ['2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'] },
    { id: 'm-to-f', brandId: 'b-toyota', brandName: 'Toyota', name: 'Fortuner', years: ['2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'] },
    { id: 'm-to-i', brandId: 'b-toyota', brandName: 'Toyota', name: 'Innova Hycross', years: ['2022', '2023', '2024', '2025', '2026'] },
    { id: 'm-ho-c', brandId: 'b-honda', brandName: 'Honda', name: 'City', years: ['2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'] },
    { id: 'm-hy-c', brandId: 'b-hyundai', brandName: 'Hyundai', name: 'Creta', years: ['2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'] },
    { id: 'm-ma-x', brandId: 'b-mahindra', brandName: 'Mahindra', name: 'XUV700', years: ['2021', '2022', '2023', '2024', '2025', '2026'] },
    { id: 'm-ta-h', brandId: 'b-tata', brandName: 'Tata', name: 'Harrier', years: ['2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'] },
    { id: 'm-ki-s', brandId: 'b-kia', brandName: 'Kia', name: 'Seltos', years: ['2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'] },
  ],
  products: [
    {
      id: 'prod-monarch-nappa',
      name: 'Monarch Bespoke Nappa Leather Cover',
      slug: 'monarch-bespoke-nappa-leather',
      sku: 'BEN-MON-NAP-01',
      description: 'The pinnacle of automotive luxury. Made from authentic European full-grain Nappa leather, featuring double-stitch diamond embroidery, ultra-high-density memory foam cushioning, and certified OEM side-airbag integration. Handcrafted for a precise, glove-like fit.',
      category: 'Nappa Leather Series',
      brand: 'Tesla',
      vehicleModels: ['Model Y', 'Model 3'],
      vehicleYears: ['2021', '2022', '2023', '2024', '2025', '2026'],
      material: 'Nappa Leather',
      colors: ['Saddle Brown', 'Onyx Black', 'Alabaster White'],
      mrp: 799,
      offerPrice: 699,
      stock: 12,
      warranty: '5 Years',
      featured: true,
      trending: true,
      status: 'active',
      rating: 4.9,
      reviewsCount: 142,
      specifications: [
        { key: 'Material', value: '100% Genuine Full-grain European Nappa Leather' },
        { key: 'Stitching', value: 'Double-thread luxury diamond quilting' },
        { key: 'Foam Thickness', value: '12mm High-Density Memory Foam Backing' },
        { key: 'Airbag Safety', value: 'Certified Computer-stitched Side-Airbag Seams' },
        { key: 'Installation Time', value: '3 - 4 Hours Professional Fit' },
      ],
      seoTitle: 'Monarch Premium Genuine Nappa Leather Seat Covers | Benim',
      seoDescription: 'Elevate your Tesla with ultra-luxury full grain Nappa Leather seat covers by Benim. Certified airbag-safe, handcrafted, and backed by a 5-year warranty.',
      metaKeywords: 'tesla seat covers, nappa leather seat covers, luxury car seat covers, custom-fit seat covers',
      galleryImages: [
        'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=1200&auto=format&fit=crop', // luxury interior saddle
        'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1200&auto=format&fit=crop', // steering wheel/interior
        'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1200&auto=format&fit=crop', // sports seat black
      ],
      productVideo: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    },
    {
      id: 'prod-stealth-alcantara',
      name: 'Stealth Sport Alcantara & PU Hybrid Cover',
      slug: 'stealth-sport-alcantara-pu-hybrid',
      sku: 'BEN-STE-ALC-02',
      description: 'Engineered for high-performance driving. Combining the elite thermal-regulating comfort of Alcantara central inserts with ultra-durable reinforced PU leather side bolsters. Perfect for sports cars and high-performance electric vehicles.',
      category: 'Alcantara Sport Series',
      brand: 'BMW',
      vehicleModels: ['3-Series', '5-Series'],
      vehicleYears: ['2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'],
      material: 'Alcantara',
      colors: ['Charcoal Gray', 'M-Performance Blue', 'Onyx Black'],
      mrp: 649,
      offerPrice: 549,
      stock: 8,
      warranty: '3 Years',
      featured: true,
      trending: true,
      status: 'active',
      rating: 4.8,
      reviewsCount: 89,
      specifications: [
        { key: 'Material', value: 'Italian Alcantara with Premium Matte Tech PU' },
        { key: 'Style', value: 'Sport-contoured side bolsters with anti-slip backing' },
        { key: 'Thermal Comfort', value: 'Breathable composite weave (cool in summer, warm in winter)' },
        { key: 'Airbag Safety', value: 'Integrated Laser-burst safety seam' },
        { key: 'Installation Time', value: '2 - 3 Hours' },
      ],
      seoTitle: 'Stealth Sport Alcantara Seat Covers for BMW | Benim',
      seoDescription: 'Unleash the ultimate sporty aesthetic with Benim Alcantara hybrid seat covers. Crafted for comfort, performance, and heavy wear.',
      metaKeywords: 'bmw seat covers, alcantara seat covers, sport car seat covers, custom fit alcantara',
      galleryImages: [
        'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1200&auto=format&fit=crop', // luxury black interior close up
        'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1200&auto=format&fit=crop', // premium cockpit
      ],
    },
    {
      id: 'prod-aurora-pu',
      name: 'Aurora Elite Custom-Fit Vegan PU Cover',
      slug: 'aurora-elite-vegan-pu',
      sku: 'BEN-AUR-PU-03',
      description: 'The standard of modern, eco-friendly luxury. Our flagship vegan PU leather offers the same rich, premium grain and soft touch as fine cowhide, combined with stain-resistant protection, easy maintenance, and 100% waterproof coverage.',
      category: 'Premium PU Leather',
      brand: 'Mercedes-Benz',
      vehicleModels: ['C-Class', 'E-Class'],
      vehicleYears: ['2020', '2021', '2022', '2023', '2024', '2025', '2026'],
      material: 'PU Leather',
      colors: ['Cream Beige', 'Chestnut Brown', 'Onyx Black'],
      mrp: 499,
      offerPrice: 399,
      stock: 25,
      warranty: '3 Years',
      featured: true,
      trending: false,
      status: 'active',
      rating: 4.7,
      reviewsCount: 215,
      specifications: [
        { key: 'Material', value: 'Eco-conscious Grade-A Polyurethane (PU) Vegan Leather' },
        { key: 'Waterproof', value: '100% impervious to liquids, sweat, and stains' },
        { key: 'Fit', value: '3D laser-mapped vehicle-specific tailoring' },
        { key: 'Comfort', value: 'Multi-layer composite padding with 10mm elastic foam' },
      ],
      galleryImages: [
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop', // Mercedes steering
        'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=1200&auto=format&fit=crop', // premium dash beige
      ],
    },
    {
      id: 'prod-breeze-fabric',
      name: 'Breeze Ultra-Breathable Custom Mesh Cover',
      slug: 'breeze-ultra-breathable-custom-mesh',
      sku: 'BEN-BRE-FAB-04',
      description: 'Ideal for tropical climates and long highway commutes. Designed with advanced 3D spacer knit technology that promotes continuous airflow under your back and thighs. Lightweight, machine-washable, and extremely durable against pet claws and friction.',
      category: 'Ultra-Breathable Fabric',
      brand: 'Toyota',
      vehicleModels: ['Fortuner', 'Innova Hycross'],
      vehicleYears: ['2021', '2022', '2023', '2024', '2025', '2026'],
      material: 'Fabric',
      colors: ['Slate Gray', 'Navy Blue', 'Onyx Black'],
      mrp: 329,
      offerPrice: 249,
      stock: 40,
      warranty: '2 Years',
      featured: false,
      trending: true,
      status: 'active',
      rating: 4.6,
      reviewsCount: 64,
      specifications: [
        { key: 'Material', value: '3D High-Vent Spacer Mesh Composite' },
        { key: 'Washable', value: 'Easily removable and machine-washable' },
        { key: 'Breathability', value: 'Vented airflow design reducing sweating by 60%' },
        { key: 'Airbag Safety', value: 'Tested and certified safe' },
      ],
      galleryImages: [
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop', // porsche fabric look or dynamic car interior
      ],
    }
  ],
  offers: [
    {
      id: 'off-monsoon-2026',
      title: 'Monsoon Car Makeover Sale',
      description: 'Upgrade to pure luxury! Get up to 20% flat discount on all Nappa and Premium PU leather collections + free professional home installation.',
      discountType: 'percentage',
      discountValue: 20,
      couponCode: 'LUXURY20',
      expiryDate: '2026-08-31',
      bannerUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop',
      active: true,
      displayLocation: 'hero_banner',
    },
    {
      id: 'off-combo-pack',
      title: 'Luxury Steering & Floor Mat Combo',
      description: 'Order any Custom-Fit Seat Cover set and get a matching hand-stitched Nappa leather steering wheel cover and luxury 7D floor mats at 50% off.',
      discountType: 'fixed',
      discountValue: 100,
      couponCode: 'COMBOPACK',
      expiryDate: '2026-09-15',
      bannerUrl: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1200&auto=format&fit=crop',
      active: true,
      displayLocation: 'offers_page',
    }
  ],
  videos: [
    {
      id: 'vid-tesla-install',
      title: 'Tesla Model Y Premium Seat Cover Installation Guide',
      description: 'Step-by-step masterclass showing how we achieve a perfect, wrinkle-free glove fit on a Tesla Model Y utilizing professional tightening strings and secure buckles.',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      thumbnailUrl: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=800&auto=format&fit=crop',
      category: 'installation',
      duration: '8:45',
      featuredOnHome: true,
    },
    {
      id: 'vid-factory-tour',
      title: 'Behind the Scenes: Inside the Benim Luxury Manufacturing Facility',
      description: 'See the state-of-the-art laser-cut fabric machines, custom hand-guided embroidery stations, and our rigid quality assurance checks that make every cover unique.',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      thumbnailUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop',
      category: 'tour',
      duration: '4:12',
      featuredOnHome: true,
    },
    {
      id: 'vid-quality-test',
      title: 'Benim Nappa Leather Scratch, Water & Burn Resistance Test',
      description: 'We subject our premium genuine Nappa and Vegan leather materials to sharp metal claws, spilled hot coffee, and high heat to prove their outstanding real-world durability.',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      thumbnailUrl: 'https://images.unsplash.com/photo-1504215680048-db15dc05967b?q=80&w=800&auto=format&fit=crop',
      category: 'demo',
      duration: '3:15',
      featuredOnHome: false,
    },
    {
      id: 'vid-customer-review',
      title: 'Satisfied BMW 3-Series Customer Review - 1 Year Later',
      description: 'Listen to a genuine owner review how our Alcantara hybrid seat cover has held up after 15,000 miles of daily commuting, dog trips, and intense summer heat.',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      thumbnailUrl: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800&auto=format&fit=crop',
      category: 'review',
      duration: '2:40',
      featuredOnHome: true,
    }
  ],
  gallery: [
    { id: 'gal-1', title: 'Tesla Model Y Ultra-White Nappa Luxury', type: 'image', mediaUrl: 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=800&auto=format&fit=crop', category: 'luxury' },
    { id: 'gal-2', title: 'BMW 330i Charcoal Sporty Bolsters', type: 'image', mediaUrl: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=800&auto=format&fit=crop', category: 'customer_cars' },
    { id: 'gal-3', title: 'Before & After: Toyota Fortuner Makeover', type: 'image', mediaUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800&auto=format&fit=crop', category: 'before_after' },
    { id: 'gal-4', title: 'Mercedes E-Class Saddle Brown Perfection', type: 'image', mediaUrl: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=800&auto=format&fit=crop', category: 'luxury' },
    { id: 'gal-5', title: 'Precision Hand-guided Sewing Station', type: 'image', mediaUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop', category: 'installation' },
  ],
  testimonials: [
    {
      id: 't-1',
      customerName: 'Marcus Sterling',
      customerImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
      rating: 5,
      comment: 'Absolutely outstanding. I bought the Monarch Nappa Leather covers for my Tesla Model Y. People literally think these are custom OEM seats from the factory. The fit is incredibly tight and the quality of leather is rich and smells premium.',
      vehicle: 'Tesla Model Y',
      approved: true,
    },
    {
      id: 't-2',
      customerName: 'Elena Rostova',
      customerImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
      rating: 5,
      comment: 'Superb customer service. They helped me pick the right color for my Mercedes C-Class. I chose the Chestnut Brown Aurora PU. Easy to wipe clean, waterproof, and extremely comfortable on long drives.',
      vehicle: 'Mercedes C-Class',
      approved: true,
    },
    {
      id: 't-3',
      customerName: 'Rajesh Malhotra',
      customerImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
      rating: 4,
      comment: 'Very impressed with the Stealth Alcantara hybrid seat cover. It gives my BMW 3-Series a gorgeous, racetrack cockpit feel and keeps me completely cool in hot humid weather. Highly recommended.',
      vehicle: 'BMW 3-Series',
      approved: true,
    }
  ],
  faqs: [
    { id: 'faq-1', question: 'Do Benim seat covers interfere with vehicle side airbags?', answer: 'No. All Benim seat covers are engineered with certified Computer-Aided Safety Seams. In the event of side-airbag deployment, the seams are designed to tear instantly with negligible resistance, fully tested to match OEM specifications.', sortOrder: 1 },
    { id: 'faq-2', question: 'Can I install Benim seat covers myself, or do I need professional help?', answer: 'While our seat covers are engineered for custom fit and come with clear visual instruction booklets, we highly recommend professional installation for perfect wrinkle-free alignment. We offer Free Doorstep Professional Installation in major metropolitan areas with all custom-fit packages!', sortOrder: 2 },
    { id: 'faq-3', question: 'What is the difference between genuine Nappa leather and Premium PU Vegan leather?', answer: 'Genuine Nappa leather is authentic European animal hide, celebrated for its unique natural grain, luxury aroma, and premium patina over time. Premium PU Vegan leather is a highly advanced, environment-conscious synthetic material designed to copy the premium feel of cowhide while being 100% waterproof and stain-impervious.', sortOrder: 3 },
    { id: 'faq-4', question: 'Are these seat covers universal or specifically engineered for my car model?', answer: 'We specialize in Custom-Fit 3D Tailoring. Every order is precision-stitched and laser-cut using laser mapping data for your exact vehicle brand, model, year, and seat specifications (such as split 60/40 folding, center armrests, or electric adjustments). This ensures a perfect glove-like fit.', sortOrder: 4 },
  ],
  inquiries: [
    {
      id: 'inq-1',
      name: 'Fardin Shaikh',
      email: 'fardinshaikh3333@gmail.com',
      phone: '+91 98765 43210',
      vehicleBrand: 'Tesla',
      vehicleModel: 'Model Y',
      vehicleYear: '2025',
      message: 'Looking for a premium Saddle Brown Nappa leather seat cover with diamond quilting. Please share details and pricing.',
      materialInterest: 'Nappa Leather',
      colorInterest: 'Saddle Brown',
      status: 'pending',
      createdAt: '2026-07-09T07:15:00Z',
    }
  ],
  cms: {
    homepage: {
      heroTitle: 'CRAFTED COMFORT. UNCOMPROMISED LUXURY.',
      heroSubtitle: 'Tailored 3D precision-fit seat covers that transform your cabin into an elite executive lounge. Engineered for Tesla, BMW, Mercedes, and modern luxury cars.',
      heroButtonText: 'Customize Your Cabin',
      heroImages: [
        'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=1600&auto=format&fit=crop', // premium interior
        'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1600&auto=format&fit=crop', // leather seats
      ],
      whyChooseUs: [
        { title: '3D Precision tailors', description: 'Laser-measured mapping ensures every contour of your vehicle seats is perfectly covered with a zero-wrinkle fit.', icon: 'Layers' },
        { title: 'Airbag-Safe Tech', description: 'Engineered with computer-stitched tear seams certified to deploy instant side airbags on impact.', icon: 'ShieldAlert' },
        { title: 'Premium Material Craft', description: 'European genuine Nappa, Italian Alcantara, and luxury grade-A waterproof vegan leather of unparalleled comfort.', icon: 'Award' },
        { title: 'Free Doorstep Fitting', description: 'Receive premium professional installation directly at your house or office, free of charge.', icon: 'Wrench' }
      ],
      statistics: [
        { label: 'Luxury Cars Transformed', value: '50,000', suffix: '+' },
        { label: 'Precision Fit Accuracy', value: '99.9', suffix: '%' },
        { label: 'Craft Warranty Protection', value: '5', suffix: ' Years' },
        { label: 'Elite Customer Rating', value: '4.9', suffix: '/5' }
      ]
    },
    about: {
      story: 'Founded with a singular vision to disrupt the premium automotive aftermarket, Benim Seat Covers represents the perfect marriage of standard heritage sewing and futuristic laser cutting technologies. We believe that your car cabin is an extension of your living space and deserves the same luxury, tailoring, and touch as a bespoke executive office.',
      mission: 'To craft high-performance, precision-tailored automotive seat covers that seamlessly integrate state-of-the-art airbag safety, premium thermal comfort, and eco-conscious luxury materials.',
      vision: 'To be globally recognized as the gold standard in premium, custom-fitted vehicle luxury accessories, raising the bar for interior comfort, beauty, and durability.',
      timeline: [
        { year: '2018', title: 'The Sewing Studio Spark', description: 'Benim begins as a small boutique automotive leather styling studio catering to custom supercars in Frankfurt.' },
        { year: '2020', title: '3D Laser Mapping Integration', description: 'We digitized our entire pattern database using 3D millimeter laser scanners, ensuring flawless fit ratios.' },
        { year: '2022', title: 'Airbag Certified Sewing Systems', description: 'Fully commercialized our Airbag-Safe computerized stitch sewing technology, passing rigid EU crash testing.' },
        { year: '2025', title: 'Global Expansion & Next-Gen Vegan Materials', description: 'Opened state-of-the-art digital distribution centers and launched our industry-leading high-tensile vegan Nappa line.' }
      ],
      achievements: [
        { title: 'Premium Vehicles Styled', count: '50K+' },
        { title: 'Safety Crash Certifications', count: '4' },
        { title: 'Global Tailor Masters', count: '120+' },
        { title: 'Premium Custom Outlets', count: '15+' }
      ]
    },
    contact: {
      email: 'sales@benimseatcovers.com',
      phone: '+1 (800) 555-SEAT',
      whatsApp: '+18005557328',
      address: '742 Luxury Auto Row, Suite 100, Silicon Valley, CA 94025',
      googleMapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3168.6392949774673!2d-122.14384112347209!3d37.446845331201944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fbc0430db88e7%3A0x2f601b02b55fbe9!2sPalo%20Alto%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus',
      businessHours: [
        { days: 'Monday - Friday', hours: '9:00 AM - 7:00 PM' },
        { days: 'Saturday', hours: '10:00 AM - 5:00 PM' },
        { days: 'Sunday', hours: 'Closed (Digital Support Active)' }
      ],
      socialLinks: [
        { platform: 'Instagram', url: 'https://instagram.com/benimseatcovers' },
        { platform: 'YouTube', url: 'https://youtube.com/benimseatcovers' },
        { platform: 'Facebook', url: 'https://facebook.com/benimseatcovers' },
        { platform: 'LinkedIn', url: 'https://linkedin.com/company/benimseatcovers' }
      ]
    },
    seo: {
      metaTitle: 'Benim Seat Covers | Premium Custom-Fit Automotive Luxury',
      metaDescription: 'Shop elite bespoke custom-fit seat covers in genuine European Nappa leather, Alcantara, and high-performance vegan leather. Fully certified airbag-safe and tailored in 3D.',
      metaKeywords: 'premium car seat covers, custom fit luxury automotive interior, nappa leather covers, airbag safe seat cover',
      openGraphImage: 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=1200&auto=format&fit=crop',
    }
  }
};

class Database {
  private data: DatabaseState;

  constructor() {
    this.data = initialData;
    this.load();
  }

  private load() {
    try {
      if (fs.existsSync(DB_PATH)) {
        const fileContent = fs.readFileSync(DB_PATH, 'utf-8');
        const parsed = JSON.parse(fileContent);
        // Deep merge to make sure structure is robust
        this.data = { ...initialData, ...parsed };
      } else {
        this.save();
      }
    } catch (e) {
      console.error('Error loading db.json, using initial seed.', e);
      this.data = initialData;
    }
  }

  private save() {
    try {
      fs.writeFileSync(DB_PATH, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (e) {
      console.error('Error writing to db.json', e);
    }
  }

  // Generic and entity-specific getters/setters
  getState(): DatabaseState {
    this.load();
    return this.data;
  }

  updateState(updater: (state: DatabaseState) => void) {
    this.load();
    updater(this.data);
    this.save();
  }

  getProducts(): Product[] {
    this.load();
    return this.data.products;
  }

  addProduct(product: Omit<Product, 'id'>): Product {
    const newProduct: Product = {
      ...product,
      id: `prod-${Date.now()}`,
    };
    this.updateState((state) => {
      state.products.push(newProduct);
    });
    return newProduct;
  }

  updateProduct(id: string, updated: Partial<Product>): Product | null {
    let result: Product | null = null;
    this.updateState((state) => {
      const idx = state.products.findIndex((p) => p.id === id);
      if (idx !== -1) {
        state.products[idx] = { ...state.products[idx], ...updated };
        result = state.products[idx];
      }
    });
    return result;
  }

  deleteProduct(id: string): boolean {
    let deleted = false;
    this.updateState((state) => {
      const initialLen = state.products.length;
      state.products = state.products.filter((p) => p.id !== id);
      deleted = state.products.length < initialLen;
    });
    return deleted;
  }

  getInquiries(): Inquiry[] {
    this.load();
    return this.data.inquiries;
  }

  addInquiry(inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status'>): Inquiry {
    const newInquiry: Inquiry = {
      ...inquiry,
      id: `inq-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    this.updateState((state) => {
      state.inquiries.unshift(newInquiry);
    });
    return newInquiry;
  }

  updateInquiryStatus(id: string, status: Inquiry['status'], notes?: string): Inquiry | null {
    let result: Inquiry | null = null;
    this.updateState((state) => {
      const inq = state.inquiries.find((i) => i.id === id);
      if (inq) {
        inq.status = status;
        if (notes !== undefined) inq.notes = notes;
        result = inq;
      }
    });
    return result;
  }

  getOffers(): Offer[] {
    this.load();
    return this.data.offers;
  }

  addOffer(offer: Omit<Offer, 'id'>): Offer {
    const newOffer: Offer = {
      ...offer,
      id: `off-${Date.now()}`,
    };
    this.updateState((state) => {
      state.offers.push(newOffer);
    });
    return newOffer;
  }

  updateOffer(id: string, updated: Partial<Offer>): Offer | null {
    let result: Offer | null = null;
    this.updateState((state) => {
      const idx = state.offers.findIndex((o) => o.id === id);
      if (idx !== -1) {
        state.offers[idx] = { ...state.offers[idx], ...updated };
        result = state.offers[idx];
      }
    });
    return result;
  }

  deleteOffer(id: string): boolean {
    let deleted = false;
    this.updateState((state) => {
      const initialLen = state.offers.length;
      state.offers = state.offers.filter((o) => o.id !== id);
      deleted = state.offers.length < initialLen;
    });
    return deleted;
  }

  getVideos(): Video[] {
    this.load();
    return this.data.videos;
  }

  addVideo(video: Omit<Video, 'id'>): Video {
    const newVideo: Video = {
      ...video,
      id: `vid-${Date.now()}`,
    };
    this.updateState((state) => {
      state.videos.push(newVideo);
    });
    return newVideo;
  }

  updateVideo(id: string, updated: Partial<Video>): Video | null {
    let result: Video | null = null;
    this.updateState((state) => {
      const idx = state.videos.findIndex((v) => v.id === id);
      if (idx !== -1) {
        state.videos[idx] = { ...state.videos[idx], ...updated };
        result = state.videos[idx];
      }
    });
    return result;
  }

  deleteVideo(id: string): boolean {
    let deleted = false;
    this.updateState((state) => {
      const initialLen = state.videos.length;
      state.videos = state.videos.filter((v) => v.id !== id);
      deleted = state.videos.length < initialLen;
    });
    return deleted;
  }

  getGallery(): GalleryItem[] {
    this.load();
    return this.data.gallery;
  }

  addGalleryItem(item: Omit<GalleryItem, 'id'>): GalleryItem {
    const newItem: GalleryItem = {
      ...item,
      id: `gal-${Date.now()}`,
    };
    this.updateState((state) => {
      state.gallery.push(newItem);
    });
    return newItem;
  }

  deleteGalleryItem(id: string): boolean {
    let deleted = false;
    this.updateState((state) => {
      const initialLen = state.gallery.length;
      state.gallery = state.gallery.filter((g) => g.id !== id);
      deleted = state.gallery.length < initialLen;
    });
    return deleted;
  }

  getTestimonials(): Testimonial[] {
    this.load();
    return this.data.testimonials;
  }

  addTestimonial(testimonial: Omit<Testimonial, 'id' | 'approved'>): Testimonial {
    const newTestimonial: Testimonial = {
      ...testimonial,
      id: `t-${Date.now()}`,
      approved: false, // requires admin approval
    };
    this.updateState((state) => {
      state.testimonials.push(newTestimonial);
    });
    return newTestimonial;
  }

  approveTestimonial(id: string, approved: boolean): boolean {
    let success = false;
    this.updateState((state) => {
      const test = state.testimonials.find((t) => t.id === id);
      if (test) {
        test.approved = approved;
        success = true;
      }
    });
    return success;
  }

  deleteTestimonial(id: string): boolean {
    let deleted = false;
    this.updateState((state) => {
      const initialLen = state.testimonials.length;
      state.testimonials = state.testimonials.filter((t) => t.id !== id);
      deleted = state.testimonials.length < initialLen;
    });
    return deleted;
  }

  getFAQs(): FAQ[] {
    this.load();
    return this.data.faqs;
  }

  addFAQ(faq: Omit<FAQ, 'id'>): FAQ {
    const newFaq: FAQ = {
      ...faq,
      id: `faq-${Date.now()}`,
    };
    this.updateState((state) => {
      state.faqs.push(newFaq);
    });
    return newFaq;
  }

  updateFAQ(id: string, updated: Partial<FAQ>): FAQ | null {
    let result: FAQ | null = null;
    this.updateState((state) => {
      const idx = state.faqs.findIndex((f) => f.id === id);
      if (idx !== -1) {
        state.faqs[idx] = { ...state.faqs[idx], ...updated };
        result = state.faqs[idx];
      }
    });
    return result;
  }

  deleteFAQ(id: string): boolean {
    let deleted = false;
    this.updateState((state) => {
      const initialLen = state.faqs.length;
      state.faqs = state.faqs.filter((f) => f.id !== id);
      deleted = state.faqs.length < initialLen;
    });
    return deleted;
  }

  getCategories(): Category[] {
    this.load();
    return this.data.categories;
  }

  addCategory(cat: Omit<Category, 'id'>): Category {
    const newCat: Category = {
      ...cat,
      id: `cat-${Date.now()}`,
    };
    this.updateState((state) => {
      state.categories.push(newCat);
    });
    return newCat;
  }

  deleteCategory(id: string): boolean {
    let deleted = false;
    this.updateState((state) => {
      const initialLen = state.categories.length;
      state.categories = state.categories.filter((c) => c.id !== id);
      deleted = state.categories.length < initialLen;
    });
    return deleted;
  }

  getBrands(): Brand[] {
    this.load();
    return this.data.brands;
  }

  addBrand(brand: Omit<Brand, 'id'>): Brand {
    const newBrand: Brand = {
      ...brand,
      id: `b-${Date.now()}`,
    };
    this.updateState((state) => {
      state.brands.push(newBrand);
    });
    return newBrand;
  }

  deleteBrand(id: string): boolean {
    let deleted = false;
    this.updateState((state) => {
      const initialLen = state.brands.length;
      state.brands = state.brands.filter((b) => b.id !== id);
      // also filter models under this brand
      state.models = state.models.filter((m) => m.brandId !== id);
      deleted = state.brands.length < initialLen;
    });
    return deleted;
  }

  getModels(): VehicleModel[] {
    this.load();
    return this.data.models;
  }

  addModel(model: Omit<VehicleModel, 'id'>): VehicleModel {
    const newModel: VehicleModel = {
      ...model,
      id: `m-${Date.now()}`,
    };
    this.updateState((state) => {
      state.models.push(newModel);
    });
    return newModel;
  }

  deleteModel(id: string): boolean {
    let deleted = false;
    this.updateState((state) => {
      const initialLen = state.models.length;
      state.models = state.models.filter((m) => m.id !== id);
      deleted = state.models.length < initialLen;
    });
    return deleted;
  }

  // CMS getters / updates
  getCMS() {
    this.load();
    return this.data.cms;
  }

  updateHomepageCMS(updated: Partial<DatabaseState['cms']['homepage']>) {
    this.updateState((state) => {
      state.cms.homepage = { ...state.cms.homepage, ...updated };
    });
    return this.data.cms.homepage;
  }

  updateAboutCMS(updated: Partial<DatabaseState['cms']['about']>) {
    this.updateState((state) => {
      state.cms.about = { ...state.cms.about, ...updated };
    });
    return this.data.cms.about;
  }

  updateContactCMS(updated: Partial<DatabaseState['cms']['contact']>) {
    this.updateState((state) => {
      state.cms.contact = { ...state.cms.contact, ...updated };
    });
    return this.data.cms.contact;
  }

  updateSEOCMS(updated: Partial<DatabaseState['cms']['seo']>) {
    this.updateState((state) => {
      state.cms.seo = { ...state.cms.seo, ...updated };
    });
    return this.data.cms.seo;
  }
}

export const db = new Database();
export default db;
