import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Search, Phone, ShieldAlert, FileText, LayoutDashboard, Compass, Heart, AlertCircle } from 'lucide-react';
import { Product } from '../types';

interface NavigationProps {
  products: Product[];
  onOpenInquiry: (params?: { material?: string; color?: string }) => void;
}

export default function Navigation({ products, onOpenInquiry }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [matchedProducts, setMatchedProducts] = useState<Product[]>([]);
  
  const location = useLocation();
  const navigate = useNavigate();
  const searchRef = useRef<HTMLDivElement>(null);

  // Close menus when route changes
  useEffect(() => {
    setIsOpen(false);
    setShowSearchResults(false);
    setSearchQuery('');
  }, [location]);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle search filtering
  useEffect(() => {
    if (!searchQuery.trim()) {
      setMatchedProducts([]);
      return;
    }
    const query = searchQuery.toLowerCase();
    const results = products.filter((prod) => {
      const matchName = prod.name.toLowerCase().includes(query);
      const matchMaterial = prod.material.toLowerCase().includes(query);
      const matchSku = prod.sku.toLowerCase().includes(query);
      const matchCategory = prod.category.toLowerCase().includes(query);
      const matchBrand = prod.brand.toLowerCase().includes(query);
      const matchModels = prod.vehicleModels.some(model => model.toLowerCase().includes(query));
      return matchName || matchMaterial || matchSku || matchCategory || matchBrand || matchModels;
    });
    setMatchedProducts(results.slice(0, 5));
  }, [searchQuery, products]);

  // Click outside search listener
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchResults(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Seat Covers', path: '/catalog' },
    { name: 'Videos', path: '/videos' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Special Offers', path: '/offers' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-luxury-charcoal/95 backdrop-blur-md border-b border-white/5 py-3 shadow-lg' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <span className="font-display font-bold text-lg sm:text-2xl tracking-wider text-white group-hover:text-gold-400 transition-colors">
              BENIM
            </span>
            <span className="text-[10px] font-mono tracking-widest text-gold-500 border border-gold-500/30 px-1.5 py-0.5 rounded uppercase">
              Bespoke
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-sans text-xs font-medium uppercase tracking-wider transition-colors hover:text-gold-400 ${
                  location.pathname === link.path ? 'text-gold-400 border-b border-gold-500/50 pb-1' : 'text-gray-300'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Search Bar & Primary CTA */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Search Input Container */}
            <div ref={searchRef} className="relative">
              <div className="flex items-center bg-white/5 border border-white/10 hover:border-white/20 rounded-full px-3 py-1.5 w-60 transition-all">
                <Search className="w-4 h-4 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Search vehicle, fabric, SKU..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSearchResults(true);
                  }}
                  onFocus={() => setShowSearchResults(true)}
                  className="bg-transparent text-xs text-white focus:outline-none w-full"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="text-gray-400 hover:text-white">
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Instant Search Dropdown */}
              {showSearchResults && searchQuery && (
                <div className="absolute right-0 mt-2 w-80 bg-luxury-slate border border-white/10 rounded-xl shadow-2xl p-2 z-50 animate-fade-in">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-gray-500 px-3 py-1.5 border-b border-white/5">
                    Search Results ({matchedProducts.length})
                  </div>
                  {matchedProducts.length > 0 ? (
                    <div className="max-h-64 overflow-y-auto mt-1">
                      {matchedProducts.map((prod) => (
                        <div
                          key={prod.id}
                          onClick={() => {
                            navigate(`/catalog/${prod.slug}`);
                            setShowSearchResults(false);
                            setSearchQuery('');
                          }}
                          className="flex items-center gap-3 p-2 hover:bg-white/5 rounded-lg cursor-pointer transition-colors"
                        >
                          <img
                            src={prod.galleryImages[0]}
                            alt={prod.name}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 object-cover rounded-md"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-semibold text-white truncate">{prod.name}</h4>
                            <p className="text-[10px] text-gray-400 truncate">
                              {prod.brand} • {prod.material}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className="text-xs font-mono text-gold-400">${prod.offerPrice || prod.mrp}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-xs text-gray-400">
                      No matching seat covers found.
                    </div>
                  )}
                  <div
                    onClick={() => {
                      navigate(`/catalog?search=${encodeURIComponent(searchQuery)}`);
                      setShowSearchResults(false);
                    }}
                    className="mt-1 text-center text-[11px] text-gold-400 hover:underline py-1.5 block cursor-pointer border-t border-white/5"
                  >
                    View all matching results
                  </div>
                </div>
              )}
            </div>

            {/* Quick Enquiry CTA */}
            <button
              onClick={() => onOpenInquiry()}
              className="bg-gold-500 hover:bg-gold-600 text-luxury-charcoal text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full transition-all duration-300 flex items-center gap-1.5 shadow-md shadow-gold-500/10 cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5" />
              Get Bespoke Quote
            </button>

            {/* Admin Console Access */}
            <Link
              to="/admin"
              title="Admin Dashboard"
              className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-colors"
            >
              <LayoutDashboard className="w-4.5 h-4.5" />
            </Link>
          </div>

          {/* Mobile Menu Trigger & Search Trigger */}
          <div className="flex items-center space-x-2 lg:hidden">
            <Link
              to="/admin"
              className="p-1.5 text-gray-400 hover:text-white"
              title="Admin Console"
            >
              <LayoutDashboard className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-300 hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-40 top-[56px] bg-luxury-charcoal/98 backdrop-blur-lg flex flex-col p-6 animate-fade-in border-t border-white/5">
          {/* Mobile Search Box */}
          <div className="mb-6">
            <div className="flex items-center bg-white/5 border border-white/10 rounded-full px-3 py-2">
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <input
                type="text"
                placeholder="Search premium seat covers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-xs text-white focus:outline-none w-full"
              />
            </div>
            {searchQuery && (
              <div className="mt-2 bg-luxury-slate/80 rounded-xl p-2 border border-white/5">
                {matchedProducts.length > 0 ? (
                  matchedProducts.map((prod) => (
                    <Link
                      key={prod.id}
                      to={`/catalog/${prod.slug}`}
                      className="flex items-center gap-2 p-1.5 hover:bg-white/5 rounded"
                    >
                      <span className="text-xs text-white truncate">{prod.name}</span>
                      <span className="text-[10px] text-gold-400 ml-auto font-mono">${prod.offerPrice || prod.mrp}</span>
                    </Link>
                  ))
                ) : (
                  <p className="text-[10px] text-gray-500 p-2">No results found.</p>
                )}
              </div>
            )}
          </div>

          {/* Mobile Navigation Links */}
          <div className="flex flex-col space-y-4 flex-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-sans text-base font-semibold tracking-wide uppercase ${
                  location.pathname === link.path ? 'text-gold-400' : 'text-gray-300'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile CTAs */}
          <div className="pt-6 border-t border-white/5 space-y-3">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenInquiry();
              }}
              className="w-full bg-gold-500 hover:bg-gold-600 text-luxury-charcoal font-bold uppercase tracking-wider py-3 rounded-xl transition-all text-sm text-center block cursor-pointer"
            >
              Get Bespoke Quote
            </button>
            <a
              href="tel:+18005557328"
              className="w-full border border-white/10 hover:border-white/20 text-white font-semibold py-3 rounded-xl text-xs text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-3.5 h-3.5" /> Call Showroom
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
