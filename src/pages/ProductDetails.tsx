import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, ShieldAlert, Award, Wrench, MessageSquare, Phone, ArrowLeft, Check, Copy, Play, Sparkles, AlertTriangle, ShieldCheck } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailsProps {
  products: Product[];
  onOpenInquiry: (params: { material: string; color: string; brand: string; model: string }) => void;
}

export default function ProductDetails({ products, onOpenInquiry }: ProductDetailsProps) {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [showVideo, setShowVideo] = useState(false);
  const [copiedSku, setCopiedSku] = useState(false);

  useEffect(() => {
    if (!slug) return;
    const matched = products.find((p) => p.slug === slug);
    if (matched) {
      setProduct(matched);
      setActiveImage(matched.galleryImages[0]);
      setSelectedColor(matched.colors[0]);
      setShowVideo(false);
    }
  }, [slug, products]);

  if (!product) {
    return (
      <div className="pt-32 pb-16 text-center text-gray-400 max-w-lg mx-auto space-y-4">
        <AlertTriangle className="w-12 h-12 mx-auto text-gold-500 animate-pulse" />
        <h2 className="font-display text-xl font-bold text-white">Bespoke Collection Not Found</h2>
        <p className="text-xs">The requested premium seat cover pattern is either archived or unavailable in this region.</p>
        <Link to="/catalog" className="inline-block bg-gold-500 hover:bg-gold-600 text-luxury-charcoal text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded-xl transition-all">
          Browse Active Catalogue
        </Link>
      </div>
    );
  }

  const handleCopySku = () => {
    navigator.clipboard.writeText(product.sku);
    setCopiedSku(true);
    setTimeout(() => setCopiedSku(false), 3000);
  };

  const handleEnquire = () => {
    onOpenInquiry({
      material: product.material,
      color: selectedColor,
      brand: product.brand,
      model: product.vehicleModels[0],
    });
  };

  // Curate related products
  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.material === product.material && p.status === 'active')
    .slice(0, 3);

  return (
    <div className="pt-24 pb-16 space-y-16">
      {/* Back button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/catalog" className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-gold-400 transition-colors font-mono uppercase tracking-wider">
          <ArrowLeft className="w-4 h-4" /> Back to Catalogue
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Image & Video Gallery Block (Left - 7 columns) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/5 bg-luxury-slate group shadow-2xl">
              {showVideo && product.productVideo ? (
                <iframe
                  src={product.productVideo}
                  title={`${product.name} Video Walkthrough`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              ) : (
                <>
                  <img
                    src={activeImage}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {product.productVideo && (
                    <button
                      onClick={() => setShowVideo(true)}
                      className="absolute inset-0 bg-black/30 group-hover:bg-black/40 flex items-center justify-center transition-colors"
                    >
                      <span className="p-4 bg-gold-500 text-luxury-charcoal rounded-full hover:scale-110 transition-transform duration-300">
                        <Play className="w-6 h-6 fill-luxury-charcoal" />
                      </span>
                    </button>
                  )}
                </>
              )}
            </div>

            {/* Thumbnail selector row */}
            <div className="flex gap-3">
              {product.galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveImage(img);
                    setShowVideo(false);
                  }}
                  className={`w-20 h-20 rounded-xl overflow-hidden border transition-all ${
                    activeImage === img && !showVideo ? 'border-gold-500 scale-102 shadow-lg shadow-gold-500/20' : 'border-white/5 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} Thumb`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </button>
              ))}
              
              {product.productVideo && (
                <button
                  onClick={() => setShowVideo(true)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border flex flex-col items-center justify-center transition-all bg-luxury-slate ${
                    showVideo ? 'border-gold-500 scale-102 shadow-lg shadow-gold-500/20' : 'border-white/5 opacity-60 hover:opacity-100'
                  }`}
                >
                  <Play className="w-6 h-6 text-gold-500" />
                  <span className="text-[8px] uppercase tracking-wider font-mono mt-1 font-bold text-gray-400">Play Clip</span>
                </button>
              )}
            </div>
          </div>

          {/* Configuration Detail block (Right - 5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono tracking-widest text-gold-500 border border-gold-500/30 px-2 py-0.5 rounded uppercase font-bold">
                  {product.category}
                </span>
                <span className="text-[10px] font-mono text-gray-400 font-semibold uppercase tracking-wider">
                  SKU: {product.sku}
                </span>
                <button onClick={handleCopySku} className="text-gray-400 hover:text-white" title="Copy SKU">
                  {copiedSku ? <span className="text-emerald-400 text-[10px]">Copied!</span> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight uppercase">
                {product.name}
              </h1>

              {/* Star Rating summary */}
              <div className="flex items-center gap-1.5 text-xs text-gold-400 font-mono">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-500" />
                  ))}
                </div>
                <span>{product.rating} Rating ({product.reviewsCount} verified reviews)</span>
              </div>

              <p className="text-gray-300 text-xs leading-relaxed">{product.description}</p>
            </div>

            {/* Colors selection */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">Available Cabin Colors</span>
              <div className="flex gap-2">
                {product.colors.map((col) => (
                  <button
                    key={col}
                    onClick={() => setSelectedColor(col)}
                    className={`px-3 py-1.5 rounded-xl border text-[11px] font-semibold transition-all ${
                      selectedColor === col
                        ? 'bg-gold-500 text-luxury-charcoal border-gold-500 font-bold'
                        : 'bg-white/5 border-white/5 hover:border-white/10 text-gray-300'
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>

            {/* Compatibility specifications list */}
            <div className="space-y-2.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-gold-500 font-bold block">Perfect Tailored Fit Mapped For:</span>
              <div className="grid grid-cols-2 gap-3 bg-white/5 rounded-2xl p-4 border border-white/5">
                <div>
                  <span className="text-[9px] text-gray-500 block">Compatible Brand</span>
                  <span className="text-xs text-white font-semibold uppercase">{product.brand}</span>
                </div>
                <div>
                  <span className="text-[9px] text-gray-500 block">Specific Models</span>
                  <span className="text-xs text-white font-semibold">{product.vehicleModels.join(', ')}</span>
                </div>
                <div>
                  <span className="text-[9px] text-gray-500 block">Applicable Years</span>
                  <span className="text-xs text-white font-semibold">{product.vehicleYears.join(', ')}</span>
                </div>
                <div>
                  <span className="text-[9px] text-gray-500 block">Warranty Cover</span>
                  <span className="text-xs text-gold-400 font-semibold">{product.warranty} Comprehensive</span>
                </div>
              </div>
            </div>

            {/* Pricing Summary / CTA section */}
            <div className="pt-4 border-t border-white/5">
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <span className="text-[10px] text-gray-500 block">Bespoke Fitting Inclusive Price</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-mono font-bold text-gold-400">${product.offerPrice || product.mrp}</span>
                    {product.offerPrice && (
                      <span className="text-xs text-gray-500 line-through font-mono">${product.mrp}</span>
                    )}
                  </div>
                </div>
                <div className="text-right text-xs text-gray-400">
                  <span className="block font-semibold text-emerald-400">✓ In Stock</span>
                  <span>Ready for dispatch</span>
                </div>
              </div>

              {/* Action grid CTAs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={handleEnquire}
                  className="bg-gold-500 hover:bg-gold-600 text-luxury-charcoal text-xs font-bold uppercase tracking-wider py-4 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-gold-500/10"
                >
                  <MessageSquare className="w-4 h-4" /> Book Home Installation
                </button>
                <a
                  href="tel:+18005557328"
                  className="border border-white/20 hover:border-white/40 text-white text-xs font-bold uppercase tracking-wider py-4 rounded-xl text-center flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold-500" /> Phone Consultation
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Extended Specifications details tab table */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-luxury-slate border border-white/5 rounded-3xl p-6 md:p-8 space-y-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-gold-500" />
            <h2 className="font-display text-lg sm:text-xl font-bold text-white uppercase tracking-wide">
              Technical Specifications & Craft Details
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider">Premium Attributes</h3>
              <table className="w-full text-xs">
                <tbody className="divide-y divide-white/5">
                  {product.specifications.map((spec) => (
                    <tr key={spec.key}>
                      <td className="py-2.5 text-gray-400 font-mono">{spec.key}</td>
                      <td className="py-2.5 text-white text-right font-medium">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider">Safety & Ventilation Standards</h3>
              <div className="space-y-3.5 bg-white/5 rounded-2xl p-5 border border-white/5">
                <div className="flex items-start gap-3 text-xs">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">OEM Airbag Tear Seams</span>
                    <p className="text-gray-400 mt-1">Computer-guided stitching breaks instantly upon side bolster airbag triggers, fully certified to automotive safety regulations.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-xs">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Aero-Cool Ventilation Mesh</span>
                    <p className="text-gray-400 mt-1">Allows seamless heat transfer, fully compatible with advanced built-in seat heating and cooling air ventilation pads.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products carousel */}
      {relatedProducts.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="font-display text-xl font-bold text-white tracking-tight">Related Luxury Collections</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((prod) => (
              <div
                key={prod.id}
                className="bg-luxury-slate border border-white/5 rounded-2xl overflow-hidden shadow-lg hover:scale-101 transition-all flex flex-col justify-between"
              >
                <div className="relative aspect-video">
                  <img src={prod.galleryImages[0]} alt={prod.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </div>
                <div className="p-4 space-y-3">
                  <h3 className="text-xs font-bold text-white uppercase truncate">{prod.name}</h3>
                  <div className="flex items-baseline justify-between pt-1">
                    <span className="text-xs font-mono font-bold text-gold-400">${prod.offerPrice || prod.mrp}</span>
                    <Link to={`/catalog/${prod.slug}`} className="text-[10px] text-gray-400 hover:text-gold-400 font-mono uppercase">
                      Inspect &gt;
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sticky Bottom Bar on Mobile for Instant Contact */}
      <div className="fixed bottom-0 left-0 w-full z-40 bg-luxury-slate/95 border-t border-white/10 py-3.5 px-4 sm:hidden flex items-center justify-between shadow-2xl backdrop-blur-md">
        <div>
          <span className="text-[9px] text-gray-500 uppercase block">Configured Spec</span>
          <span className="text-sm font-mono font-bold text-gold-400">${product.offerPrice || product.mrp}</span>
        </div>
        <div className="flex gap-2">
          <a
            href={`https://wa.me/18005557328?text=Hello,%20I%20am%20interested%20in%20the%20${encodeURIComponent(product.name)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs flex items-center justify-center gap-1 font-bold"
          >
            WhatsApp
          </a>
          <button
            onClick={handleEnquire}
            className="bg-gold-500 hover:bg-gold-600 text-luxury-charcoal py-2 px-3 rounded-xl text-xs font-bold uppercase tracking-wider"
          >
            Request Fit
          </button>
        </div>
      </div>
    </div>
  );
}
