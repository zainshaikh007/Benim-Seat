import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Filter, SlidersHorizontal, Search, Star, MessageSquare, ArrowUpDown, ChevronRight, CheckCircle2, RefreshCw, X } from 'lucide-react';
import { Product } from '../types';

interface SeatCoversProps {
  products: Product[];
  categories: any[];
  brands: any[];
  models: any[];
  onOpenInquiry: (params: { material: string; color: string; brand: string; model: string }) => void;
  onAddToCompare: (prod: Product) => void;
  compareList: Product[];
  onOpenCompare: () => void;
}

export default function SeatCovers({
  products,
  categories,
  brands,
  models,
  onOpenInquiry,
  onAddToCompare,
  compareList,
  onOpenCompare,
}: SeatCoversProps) {
  const location = useLocation();
  const navigate = useNavigate();

  // Parse URL search parameters for initial values (e.g. ?brand=Tesla)
  const queryParams = new URLSearchParams(location.search);
  const initialBrand = queryParams.get('brand') || '';
  const initialMaterial = queryParams.get('material') || '';
  const initialCategory = queryParams.get('category') || '';
  const initialSearch = queryParams.get('search') || '';

  // Filter States
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [selectedModel, setSelectedModel] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState(initialMaterial);
  const [selectedColor, setSelectedColor] = useState('');
  const [priceRange, setPriceRange] = useState(1000);
  const [selectedCollection, setSelectedCollection] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [searchQuery, setSearchQuery] = useState(initialSearch);

  // Sync URL search params change
  useEffect(() => {
    const brand = queryParams.get('brand') || '';
    const mat = queryParams.get('material') || '';
    const cat = queryParams.get('category') || '';
    const search = queryParams.get('search') || '';
    
    if (brand) setSelectedBrand(brand);
    if (mat) setSelectedMaterial(mat);
    if (cat) setSelectedCollection(cat);
    if (search) setSearchQuery(search);
  }, [location.search]);

  // Filter products based on state
  const filteredProducts = products.filter((prod) => {
    if (prod.status !== 'active') return false;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = prod.name.toLowerCase().includes(q);
      const matchMat = prod.material.toLowerCase().includes(q);
      const matchBrand = prod.brand.toLowerCase().includes(q);
      const matchModel = prod.vehicleModels.some(m => m.toLowerCase().includes(q));
      if (!matchName && !matchMat && !matchBrand && !matchModel) return false;
    }

    // Brand Filter
    if (selectedBrand && prod.brand !== selectedBrand) return false;

    // Model Filter
    if (selectedModel && !prod.vehicleModels.includes(selectedModel)) return false;

    // Year Filter
    if (selectedYear && !prod.vehicleYears.includes(selectedYear)) return false;

    // Material Filter
    if (selectedMaterial && prod.material !== selectedMaterial) return false;

    // Color Filter
    if (selectedColor && !prod.colors.includes(selectedColor)) return false;

    // Price Filter
    const activePrice = prod.offerPrice || prod.mrp;
    if (activePrice > priceRange) return false;

    // Collection/Category Filter
    if (selectedCollection && prod.category !== selectedCollection) return false;

    return true;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const priceA = a.offerPrice || a.mrp;
    const priceB = b.offerPrice || b.mrp;

    if (sortBy === 'price_low_high') return priceA - priceB;
    if (sortBy === 'price_high_low') return priceB - priceA;
    if (sortBy === 'newest') return b.sku.localeCompare(a.sku); // simulated newest
    return b.rating - a.rating; // default: popular / rating
  });

  const handleResetFilters = () => {
    setSelectedBrand('');
    setSelectedModel('');
    setSelectedYear('');
    setSelectedMaterial('');
    setSelectedColor('');
    setPriceRange(1000);
    setSelectedCollection('');
    setSearchQuery('');
    navigate('/catalog');
  };

  const isCompareSelected = (id: string) => compareList.some((p) => p.id === id);

  return (
    <div className="pt-24 pb-16 space-y-12">
      {/* Catalog Title Banner */}
      <section className="bg-gradient-to-r from-luxury-slate to-luxury-charcoal border-b border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold block">Cabin Customization Catalog</span>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">Tailored Seat Covers</h1>
              <p className="text-gray-400 text-xs max-w-xl leading-relaxed">
                Browse our premium 3D custom-fit collections in genuine European Nappa leather, racetrack-grade Alcantara, and stain-resistant PU.
              </p>
            </div>

            {/* Quick search input */}
            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 flex items-center gap-2 max-w-sm w-full">
              <Search className="w-4 h-4 text-gray-400 shrink-0" />
              <input
                type="text"
                placeholder="Search catalogue..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-xs text-white focus:outline-none w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="bg-luxury-slate border border-white/5 rounded-2xl p-6 h-fit space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/5">
              <div className="flex items-center gap-2 text-white font-bold text-xs uppercase tracking-wider">
                <SlidersHorizontal className="w-4 h-4 text-gold-500" />
                <span>Filters</span>
              </div>
              <button
                onClick={handleResetFilters}
                className="text-[10px] font-mono text-gray-500 hover:text-gold-400 uppercase tracking-wider flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" /> Clear All
              </button>
            </div>

            {/* Brand Filter */}
            <div className="space-y-2">
              <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">Automobile Brand</label>
              <select
                value={selectedBrand}
                onChange={(e) => {
                  setSelectedBrand(e.target.value);
                  setSelectedModel(''); // reset model
                }}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
              >
                <option value="" className="bg-luxury-slate text-gray-400">All Brands</option>
                {brands.map((b) => (
                  <option key={b.id} value={b.name} className="bg-luxury-slate text-white">{b.name}</option>
                ))}
              </select>
            </div>

            {/* Model Filter */}
            {selectedBrand && (
              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">Vehicle Model</label>
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500 animate-fade-in"
                >
                  <option value="" className="bg-luxury-slate text-gray-400">All Models</option>
                  {models
                    .filter((m) => m.brandName === selectedBrand)
                    .map((m) => (
                      <option key={m.id} value={m.name} className="bg-luxury-slate text-white">{m.name}</option>
                    ))}
                </select>
              </div>
            )}

            {/* Material Filter */}
            <div className="space-y-2">
              <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">Seat Cover Fabric</label>
              <select
                value={selectedMaterial}
                onChange={(e) => setSelectedMaterial(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
              >
                <option value="" className="bg-luxury-slate text-gray-400">All Materials</option>
                {['Nappa Leather', 'PU Leather', 'Alcantara', 'Fabric'].map((mat) => (
                  <option key={mat} value={mat} className="bg-luxury-slate text-white">{mat}</option>
                ))}
              </select>
            </div>

            {/* Color Shade Filter */}
            <div className="space-y-2">
              <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">Color Shade</label>
              <select
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
              >
                <option value="" className="bg-luxury-slate text-gray-400">All Colors</option>
                {['Saddle Brown', 'Onyx Black', 'Cream Beige', 'Alabaster White', 'Charcoal Gray', 'M-Performance Blue', 'Chestnut Brown', 'Slate Gray'].map((col) => (
                  <option key={col} value={col} className="bg-luxury-slate text-white">{col}</option>
                ))}
              </select>
            </div>

            {/* Collection Filter */}
            <div className="space-y-2">
              <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">Premium Collection</label>
              <select
                value={selectedCollection}
                onChange={(e) => setSelectedCollection(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
              >
                <option value="" className="bg-luxury-slate text-gray-400">All Collections</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.name} className="bg-luxury-slate text-white">{c.name}</option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-wider text-gray-400">
                <span>Max Price Limit</span>
                <span className="text-gold-400 font-bold">${priceRange}</span>
              </div>
              <input
                type="range"
                min="200"
                max="1000"
                step="50"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-gold-500 bg-white/5 h-1 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-500">
                <span>$200</span>
                <span>$1000</span>
              </div>
            </div>
          </div>

          {/* Catalog Products Listing Grid */}
          <div className="lg:col-span-3 space-y-6">
            {/* Sort & Stats */}
            <div className="bg-luxury-slate border border-white/5 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-gray-400">
                Found <span className="text-white font-semibold font-mono">{sortedProducts.length}</span> luxury seat covers
              </span>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 flex items-center gap-1 shrink-0">
                  <ArrowUpDown className="w-3.5 h-3.5" /> Sort By
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-gold-500 cursor-pointer"
                >
                  <option value="popular" className="bg-luxury-slate">Customer Rating</option>
                  <option value="newest" className="bg-luxury-slate">Newest Release</option>
                  <option value="price_low_high" className="bg-luxury-slate">Price: Low to High</option>
                  <option value="price_high_low" className="bg-luxury-slate">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {sortedProducts.length === 0 ? (
              <div className="bg-luxury-slate border border-white/5 rounded-3xl p-12 text-center text-gray-400 space-y-3">
                <Filter className="w-12 h-12 mx-auto text-gold-500/30" />
                <h3 className="font-display text-lg font-bold text-white">No Matching Covers Found</h3>
                <p className="text-xs max-w-sm mx-auto text-gray-500">
                  Try clearing some filters or decreasing your max price limit to explore our bespoke catalog.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="bg-gold-500 hover:bg-gold-600 text-luxury-charcoal text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl transition-all cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {sortedProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="bg-luxury-slate border border-white/5 hover:border-white/10 rounded-2xl overflow-hidden shadow-lg transition-all hover:scale-101 flex flex-col justify-between group"
                  >
                    {/* Cover Art Image */}
                    <div className="relative aspect-video">
                      <img
                        src={prod.galleryImages[0]}
                        alt={prod.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      
                      {/* Compare Checkbox */}
                      <div className="absolute top-3 right-3 bg-luxury-charcoal/90 backdrop-blur-md border border-white/10 px-2 py-1 rounded-xl flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          id={`cmp-${prod.id}`}
                          checked={isCompareSelected(prod.id)}
                          onChange={() => onAddToCompare(prod)}
                          className="w-3.5 h-3.5 accent-gold-500 rounded cursor-pointer"
                        />
                        <label htmlFor={`cmp-${prod.id}`} className="text-[9px] font-mono uppercase tracking-wider text-gray-300 cursor-pointer">
                          {isCompareSelected(prod.id) ? 'Selected' : 'Compare'}
                        </label>
                      </div>

                      {prod.offerPrice && (
                        <span className="absolute top-3 left-3 bg-red-600 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                          Save ${prod.mrp - prod.offerPrice}
                        </span>
                      )}
                    </div>

                    {/* Content Detail info */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1 text-[10px] text-gold-400 font-mono">
                          <Star className="w-3 h-3 fill-gold-400 text-gold-500" />
                          <span>{prod.rating} • 3D Custom Fit</span>
                        </div>
                        <h3 className="text-xs font-bold text-white line-clamp-2 uppercase tracking-wide group-hover:text-gold-400 transition-colors">
                          {prod.name}
                        </h3>
                        <p className="text-[10px] text-gray-400">
                          Fits: <span className="text-gray-300 font-medium">{prod.brand} {prod.vehicleModels.join(', ')}</span>
                        </p>
                        <p className="text-[10px] text-gray-400">
                          Fabric: <span className="text-gray-300 font-medium">{prod.material}</span> • Color: <span className="text-gray-300 font-medium">{prod.colors.join(', ')}</span>
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/5 space-y-3">
                        <div className="flex items-baseline justify-between">
                          <div>
                            <span className="text-[9px] text-gray-500 block uppercase">Fitted Quote</span>
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-sm font-mono font-bold text-gold-400">${prod.offerPrice || prod.mrp}</span>
                              {prod.offerPrice && (
                                <span className="text-[10px] text-gray-500 line-through font-mono">${prod.mrp}</span>
                              )}
                            </div>
                          </div>
                          <span className="text-[10px] font-mono text-emerald-400 uppercase">✓ In Stock</span>
                        </div>

                        {/* Interactive CTAs */}
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => navigate(`/catalog/${prod.slug}`)}
                            className="bg-white/5 hover:bg-white/10 text-white py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider text-center transition-colors border border-white/5 cursor-pointer"
                          >
                            Walkthrough
                          </button>
                          <button
                            onClick={() => onOpenInquiry({
                              material: prod.material,
                              color: prod.colors[0],
                              brand: prod.brand,
                              model: prod.vehicleModels[0],
                            })}
                            className="bg-gold-500 hover:bg-gold-600 text-luxury-charcoal py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider text-center transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <MessageSquare className="w-3 h-3" /> Quote
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sticky Bottom Compare Bar if compare items exist */}
      {compareList.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-luxury-slate/95 border border-gold-500/30 px-6 py-3.5 rounded-full flex items-center gap-4 shadow-2xl backdrop-blur-md animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-white">
              Selected <span className="text-gold-400 font-bold font-mono">{compareList.length}</span> collections for comparison
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenCompare}
              className="bg-gold-500 hover:bg-gold-600 text-luxury-charcoal text-[11px] font-bold uppercase tracking-wider px-4 py-1.5 rounded-full transition-all cursor-pointer"
            >
              Compare Side-by-Side
            </button>
            <button
              onClick={() => handleResetFilters()}
              className="p-1 text-gray-400 hover:text-white"
              title="Clear Comparison list"
            >
              <X className="w-4 h-4" onClick={(e) => {
                e.stopPropagation();
                handleResetFilters();
              }} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
