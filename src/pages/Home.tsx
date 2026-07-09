import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, ShieldCheck, Award, Wrench, Layers, ChevronRight, Phone, MessageSquare, ArrowRight, Play, Star, ChevronDown, ChevronUp, Copy, Clock, BadgePercent, Sparkles } from 'lucide-react';
import { Product, Offer, Video, FAQ, Testimonial } from '../types';
import Visualizer from '../components/Visualizer.tsx';

interface HomeProps {
  products: Product[];
  offers: Offer[];
  videos: Video[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  cms: any;
  onOpenInquiry: (params?: { material?: string; color?: string }) => void;
}

export default function Home({ products, offers, videos, testimonials, faqs, cms, onOpenInquiry }: HomeProps) {
  const navigate = useNavigate();
  const [activeHeroIdx, setActiveHeroIdx] = useState(0);
  const [beforeAfterToggle, setBeforeAfterToggle] = useState(false); // old seat vs. new seat
  const [faqOpen, setFaqOpen] = useState<Record<string, boolean>>({});
  const [copiedCoupon, setCopiedCoupon] = useState<string | null>(null);

  // Auto-scroll hero background images
  const heroImages = cms?.homepage?.heroImages || [
    'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1600&auto=format&fit=crop'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHeroIdx((prev) => (prev + 1) % heroImages.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  const toggleFaq = (id: string) => {
    setFaqOpen((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const copyCoupon = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCoupon(code);
    setTimeout(() => setCopiedCoupon(null), 3000);
  };

  // Curate featured products
  const featuredProducts = products.filter(p => p.featured && p.status === 'active');
  const trendingProducts = products.filter(p => p.trending && p.status === 'active');

  const homepageOffers = offers.filter(o => o.active && o.displayLocation !== 'popup');

  return (
    <div className="space-y-24 pb-16 overflow-hidden">
      {/* 1. Full-Width Premium Hero Banner */}
      <section id="hero-banner" className="relative h-[95vh] flex items-center justify-center overflow-hidden">
        {/* Background Slider */}
        {heroImages.map((img: string, idx: number) => (
          <div
            key={img}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === activeHeroIdx ? 'opacity-40 scale-100' : 'opacity-0 scale-105'
            }`}
          >
            <img
              src={img}
              alt="Luxury Car Cabin"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-10000"
            />
          </div>
        ))}
        {/* Bottom vignette & dark luxury grade */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal via-luxury-charcoal/40 to-black/80"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#0d0e11_100%)]"></div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-glow text-gold-400 font-mono text-[10px] tracking-widest uppercase animate-fade-in">
            <Award className="w-3.5 h-3.5" /> Handcrafted Millimeter Fitting
          </div>
          
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-tight">
            {cms?.homepage?.heroTitle || 'CRAFTED COMFORT. UNCOMPROMISED LUXURY.'}
          </h1>

          <p className="text-gray-300 text-xs sm:text-base max-w-3xl mx-auto leading-relaxed">
            {cms?.homepage?.heroSubtitle || 'Tailored 3D precision-fit seat covers that transform your cabin into an elite executive lounge. Engineered for Tesla, BMW, Mercedes, and modern luxury cars.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => {
                const el = document.getElementById('visualizer-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto bg-gold-500 hover:bg-gold-600 text-luxury-charcoal font-bold uppercase tracking-wider py-4 px-8 rounded-full transition-all text-xs cursor-pointer shadow-lg shadow-gold-500/20"
            >
              {cms?.homepage?.heroButtonText || 'Customize Your Cabin'}
            </button>
            <Link
              to="/catalog"
              className="w-full sm:w-auto border border-white/25 hover:border-white/50 text-white font-bold uppercase tracking-wider py-4 px-8 rounded-full transition-all text-xs text-center block"
            >
              Explore Catalogue
            </Link>
          </div>
        </div>

        {/* Small Active Offer Badge on Hero */}
        {homepageOffers.length > 0 && (
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-pulse bg-gold-950/90 border border-gold-500/30 px-4 py-2 rounded-2xl flex items-center gap-2 text-xs">
            <BadgePercent className="w-4 h-4 text-gold-400" />
            <span className="text-gray-200">Exclusive Promo:</span>
            <span className="text-gold-400 font-bold font-mono tracking-wide">{homepageOffers[0].couponCode}</span>
            <span className="text-gray-400">({homepageOffers[0].discountValue}% Off)</span>
          </div>
        )}
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
        {/* 2. Brand Selector Grid */}
        <section id="vehicle-brand-select" className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold block mb-1">Laser Tailored For Your Car</span>
            <h2 className="font-display text-3xl font-bold text-white tracking-tight">Select Vehicle Brand</h2>
            <p className="text-gray-400 text-xs mt-1">
              Select your automobile brand to filter our library of exact 3D-mapped seat cover patterns.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {[
              { name: 'Tesla', logo: '⚡' },
              { name: 'BMW', logo: 'Ⓜ' },
              { name: 'Mercedes-Benz', logo: '⭐' },
              { name: 'Audi', logo: '◯◯◯◯' },
              { name: 'Toyota', logo: '🛞' },
              { name: 'Honda', logo: '🄷' },
              { name: 'Hyundai', logo: '🄷🅈' },
              { name: 'Mahindra', logo: 'Ⓜ🄷' },
              { name: 'Tata', logo: '🅃' },
              { name: 'Kia', logo: '🄺' }
            ].map((br) => (
              <div
                key={br.name}
                onClick={() => navigate(`/catalog?brand=${encodeURIComponent(br.name)}`)}
                className="bg-luxury-slate border border-white/5 hover:border-gold-500/50 p-6 rounded-2xl text-center cursor-pointer transition-all hover:scale-105 group"
              >
                <div className="text-2xl mb-2 grayscale group-hover:grayscale-0 transition-all">{br.logo}</div>
                <h3 className="text-xs font-bold text-gray-300 group-hover:text-gold-400 transition-colors uppercase tracking-wider">{br.name}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Interactive Cabin Customization Suite */}
        <section id="visualizer-section" className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold block mb-1">Tailor Live Studio</span>
            <h2 className="font-display text-3xl font-bold text-white tracking-tight">3D Interior Visualizer</h2>
            <p className="text-gray-400 text-xs mt-1">
              Experiment with leather materials, stitch quilting styles, and luxury color palettes before booking.
            </p>
          </div>
          <Visualizer onOpenInquiry={onOpenInquiry} />
        </section>

        {/* 4. Featured Seat Covers Carousel */}
        <section id="featured-collection" className="space-y-8">
          <div className="flex flex-col sm:flex-row items-baseline justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold block mb-1">Elite Masterpieces</span>
              <h2 className="font-display text-3xl font-bold text-white tracking-tight">The Premium Collection</h2>
            </div>
            <Link to="/catalog" className="text-gold-400 hover:text-gold-500 text-xs font-semibold flex items-center gap-1">
              View Entire Catalogue <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {featuredProducts.slice(0, 3).map((prod) => (
              <div
                key={prod.id}
                className="bg-luxury-slate border border-white/5 rounded-2xl overflow-hidden shadow-xl transition-all hover:scale-102 flex flex-col justify-between"
              >
                <div className="relative aspect-video">
                  <img
                    src={prod.galleryImages[0]}
                    alt={prod.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {prod.offerPrice && (
                    <span className="absolute top-3 left-3 bg-red-600 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Promo Price
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 bg-luxury-charcoal/80 backdrop-blur-md text-[9px] font-mono tracking-wider text-gray-300 px-2 py-0.5 rounded border border-white/5 uppercase">
                    {prod.material}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-[10px] text-gold-400 font-mono">
                      <Star className="w-3.5 h-3.5 fill-gold-400" />
                      <span>{prod.rating} ({prod.reviewsCount} reviews)</span>
                    </div>
                    <h3 className="text-sm font-bold text-white leading-tight">{prod.name}</h3>
                    <p className="text-[11px] text-gray-400 line-clamp-2 leading-relaxed">{prod.description}</p>
                  </div>

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-500 block">Est. Configured</span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-sm font-mono font-bold text-gold-400">${prod.offerPrice || prod.mrp}</span>
                        {prod.offerPrice && <span className="text-[10px] text-gray-500 line-through font-mono">${prod.mrp}</span>}
                      </div>
                    </div>
                    <button
                      onClick={() => navigate(`/catalog/${prod.slug}`)}
                      className="border border-gold-500/30 hover:border-gold-500 text-gold-400 hover:text-white px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Bespoke Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Before & After Showcase Slider */}
        <section id="before-after" className="bg-luxury-slate border border-white/5 rounded-3xl p-6 md:p-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold block mb-1">Cabin Transformation</span>
              <h2 className="font-display text-3xl font-bold text-white tracking-tight">Before & After Installation</h2>
              <p className="text-gray-300 text-xs leading-relaxed">
                Ordinary OEM factory seats wear down, gather dirt, and lack body bolstering. Benim custom-fit covers fit securely, introducing luxurious leather textures, diamond quilted embroidery, and dual-density memory foam padding.
              </p>

              <div className="flex bg-white/5 rounded-xl p-1 border border-white/5 max-w-sm">
                <button
                  onClick={() => setBeforeAfterToggle(false)}
                  className={`flex-1 text-center py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                    !beforeAfterToggle ? 'bg-gold-500 text-luxury-charcoal' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Factory Fabric (Before)
                </button>
                <button
                  onClick={() => setBeforeAfterToggle(true)}
                  className={`flex-1 text-center py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                    beforeAfterToggle ? 'bg-gold-500 text-luxury-charcoal' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Benim Nappa (After)
                </button>
              </div>

              <div className="space-y-2 text-[11px] text-gray-400">
                <p className="flex items-center gap-2">✓ No sagging or wrinkling</p>
                <p className="flex items-center gap-2">✓ Dynamic bolster lumbar support added</p>
                <p className="flex items-center gap-2">✓ Fully compatible with heated/cooled seat ventilation</p>
              </div>
            </div>

            {/* Interactive Visual Slider Container */}
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 group shadow-2xl">
              {/* Before image */}
              <img
                src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1200&auto=format&fit=crop" // standard cockpit before look
                alt="Worn Factory Car Seats"
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                  beforeAfterToggle ? 'opacity-0' : 'opacity-100'
                }`}
              />
              {/* After image */}
              <img
                src="https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=1200&auto=format&fit=crop" // leather premium luxury after look
                alt="Bespoke Nappa Leather"
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                  beforeAfterToggle ? 'opacity-100' : 'opacity-0'
                }`}
              />

              <div className="absolute top-3 left-3 bg-black/75 text-glow font-mono text-[9px] uppercase px-2 py-0.5 rounded border border-white/5 tracking-wider">
                {beforeAfterToggle ? 'After: Benim Nappa' : 'Before: Worn Cloth'}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Why Choose Benim */}
        <section id="why-choose-benim" className="space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold block mb-1">Unmatched Benchmarks</span>
            <h2 className="font-display text-3xl font-bold text-white tracking-tight">The Benim Luxury Creed</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {(cms?.homepage?.whyChooseUs || [
              { title: '3D Precision tailors', description: 'Laser-measured mapping ensures every contour of your vehicle seats is perfectly covered with a zero-wrinkle fit.', icon: 'Layers' },
              { title: 'Airbag-Safe Tech', description: 'Engineered with computer-stitched tear seams certified to deploy instant side airbags on impact.', icon: 'ShieldAlert' },
              { title: 'Premium Material Craft', description: 'European genuine Nappa, Italian Alcantara, and luxury grade-A waterproof vegan leather of unparalleled comfort.', icon: 'Award' },
              { title: 'Free Doorstep Fitting', description: 'Receive premium professional installation directly at your house or office, free of charge.', icon: 'Wrench' }
            ]).map((feat: any, idx: number) => {
              // Icon mapping helper
              const icons: Record<string, any> = {
                Layers: <Layers className="w-6 h-6 text-gold-400" />,
                ShieldAlert: <ShieldCheck className="w-6 h-6 text-gold-400" />,
                Award: <Award className="w-6 h-6 text-gold-400" />,
                Wrench: <Wrench className="w-6 h-6 text-gold-400" />
              };
              return (
                <div key={idx} className="bg-luxury-slate border border-white/5 p-6 rounded-2xl space-y-4">
                  <div className="p-3 bg-white/5 rounded-xl w-12 h-12 flex items-center justify-center">
                    {icons[feat.icon] || <Award className="w-6 h-6 text-gold-400" />}
                  </div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">{feat.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{feat.description}</p>
                </div>
              );
            })}
          </div>

          {/* Premium Animated Counters */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white/5 rounded-3xl p-6 border border-white/5">
            {(cms?.homepage?.statistics || [
              { label: 'Luxury Cars Transformed', value: '50,000', suffix: '+' },
              { label: 'Precision Fit Accuracy', value: '99.9', suffix: '%' },
              { label: 'Craft Warranty Protection', value: '5', suffix: ' Years' },
              { label: 'Elite Customer Rating', value: '4.9', suffix: '/5' }
            ]).map((stat: any, idx: number) => (
              <div key={idx} className="text-center p-4">
                <span className="font-mono text-3xl font-bold text-gold-400">
                  {stat.value}{stat.suffix}
                </span>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Installation Process section */}
        <section id="installation-mastery" className="space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold block mb-1">Doorstep Perfection</span>
            <h2 className="font-display text-3xl font-bold text-white tracking-tight">4-Step Fitting Process</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {[
              { step: '01', title: 'Laser Pattern Match', desc: 'Select your vehicle brand, model, and year. Our database matches exact 3D laser-measured contours.' },
              { step: '02', title: 'Premium Loom Weave', desc: 'Masters handcraft your chosen material (Nappa, Alcantara, or Premium PU) with computerized computer-guided safety seams.' },
              { step: '03', title: 'Doorstep Courier', desc: 'Your finished set is shipped securely in luxury presentation boxes with a doorstep courier.' },
              { step: '04', title: 'Bespoke Fitting', desc: 'Our certified master technician fits the covers at your home or office, removing wrinkles completely.' }
            ].map((st) => (
              <div key={st.step} className="space-y-3 relative">
                <span className="font-mono text-4xl font-bold text-gold-500/20">{st.step}</span>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">{st.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 8. Video Walkthrough section */}
        <section id="video-showcase" className="space-y-8">
          <div className="flex flex-col sm:flex-row items-baseline justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold block mb-1">Visual Walkthroughs</span>
              <h2 className="font-display text-3xl font-bold text-white tracking-tight">Bespoke Video Showcase</h2>
            </div>
            <Link to="/videos" className="text-gold-400 hover:text-gold-500 text-xs font-semibold flex items-center gap-1">
              View All Videos <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {videos.slice(0, 2).map((vid) => (
              <div
                key={vid.id}
                className="bg-luxury-slate border border-white/5 rounded-2xl overflow-hidden group shadow-xl relative"
              >
                <div className="relative aspect-video">
                  <img
                    src={vid.thumbnailUrl}
                    alt={vid.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <a
                      href={vid.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 bg-gold-500 text-luxury-charcoal rounded-full hover:scale-110 transition-transform duration-300"
                    >
                      <Play className="w-6 h-6 fill-luxury-charcoal" />
                    </a>
                  </div>
                  <span className="absolute bottom-3 right-3 bg-black/75 text-[10px] text-gray-300 font-mono px-2 py-0.5 rounded">
                    {vid.duration}
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <span className="text-[9px] font-mono uppercase tracking-wider text-gold-500 font-bold">
                    {vid.category} Walkthrough
                  </span>
                  <h3 className="text-sm font-bold text-white line-clamp-1">{vid.title}</h3>
                  <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{vid.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 9. Testimonials */}
        <section id="customer-reviews" className="space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold block mb-1">Satisfied Owners</span>
            <h2 className="font-display text-3xl font-bold text-white tracking-tight">Luxury Cabin Testimonials</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {testimonials.filter(t => t.approved).slice(0, 3).map((t) => (
              <div key={t.id} className="bg-luxury-slate border border-white/5 p-6 rounded-2xl space-y-4 relative flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex gap-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-gold-500 fill-gold-500" />
                    ))}
                  </div>
                  <p className="text-xs text-gray-300 italic leading-relaxed">"{t.comment}"</p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center gap-3">
                  {t.customerImage ? (
                    <img
                      src={t.customerImage}
                      alt={t.customerName}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 object-cover rounded-full"
                    />
                  ) : (
                    <div className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full text-xs font-bold font-mono">
                      {t.customerName.charAt(0)}
                    </div>
                  )}
                  <div>
                    <h4 className="text-xs font-bold text-white">{t.customerName}</h4>
                    <span className="text-[10px] text-gold-400 font-mono uppercase">{t.vehicle} Owner</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 10. Frequently Asked Questions */}
        <section id="faqs" className="space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold block mb-1">Clear Apprehensions</span>
            <h2 className="font-display text-3xl font-bold text-white tracking-tight">Frequently Answered Queries</h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="bg-luxury-slate border border-white/5 rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-5 flex items-center justify-between text-xs sm:text-sm font-semibold text-white focus:outline-none"
                >
                  <span>{faq.question}</span>
                  {faqOpen[faq.id] ? <ChevronUp className="w-4 h-4 text-gold-500" /> : <ChevronDown className="w-4 h-4 text-gold-500" />}
                </button>
                {faqOpen[faq.id] && (
                  <div className="p-5 pt-0 text-xs text-gray-400 leading-relaxed border-t border-white/5 animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 11. Custom Contact Call To Action */}
        <section id="contact-cta" className="bg-gradient-to-r from-gold-950 via-luxury-charcoal to-luxury-slate border border-white/10 rounded-3xl p-8 md:p-12 text-center md:text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold block">Exclusive Invitation</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Request Swatches & Material Studio Consultation
              </h2>
              <p className="text-gray-300 text-xs sm:text-sm max-w-2xl">
                Coordinate a personal session with our automotive tailor. Choose material textures, test airbag safety parameters, and inspect genuine Nappa leather samples at your convenience.
              </p>
            </div>
            <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
              <button
                onClick={() => onOpenInquiry()}
                className="w-full bg-gold-500 hover:bg-gold-600 text-luxury-charcoal font-bold uppercase tracking-wider py-4 px-6 rounded-xl transition-all text-xs flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-gold-500/10"
              >
                <MessageSquare className="w-4 h-4" /> Schedule Studio Call
              </button>
              <a
                href="tel:+18005557328"
                className="w-full border border-white/20 hover:border-white/40 text-white font-bold uppercase tracking-wider py-4 px-6 rounded-xl transition-all text-xs text-center flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-gold-500" /> Dial Showroom Hot
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
