import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import InquiryModal from './components/InquiryModal';
import CompareModal from './components/CompareModal';

// Pages
import Home from './pages/Home';
import SeatCovers from './pages/SeatCovers';
import ProductDetails from './pages/ProductDetails';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Videos from './pages/Videos';
import Offers from './pages/Offers';
import Contact from './pages/Contact';
import Admin from './pages/Admin';

import { DatabaseState, Product } from './types';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  // Global DB states
  const [dbState, setDbState] = useState<DatabaseState | null>(null);
  const [loading, setLoading] = useState(true);

  // Modals & Comparison States
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryParams, setInquiryParams] = useState({
    material: '',
    color: '',
    brand: '',
    model: '',
  });

  const fetchDatabaseState = async () => {
    try {
      const response = await fetch('/api/db');
      if (response.ok) {
        const data = await response.json();
        setDbState(data);
      }
    } catch (e) {
      console.error('Failed to parse database state', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDatabaseState();
  }, []);

  const handleOpenInquiry = (params?: { material?: string; color?: string; brand?: string; model?: string }) => {
    setInquiryParams({
      material: params?.material || '',
      color: params?.color || '',
      brand: params?.brand || '',
      model: params?.model || '',
    });
    setInquiryOpen(true);
  };

  const handleAddToCompare = (prod: Product) => {
    setCompareList((prev) => {
      const exists = prev.some((p) => p.id === prod.id);
      if (exists) {
        return prev.filter((p) => p.id !== prod.id);
      }
      if (prev.length >= 3) {
        alert('You can compare a maximum of 3 luxury seat covers side-by-side.');
        return prev;
      }
      return [...prev, prod];
    });
  };

  if (loading || !dbState) {
    return (
      <div className="min-h-screen bg-luxury-charcoal flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 border-4 border-gold-500/30 border-t-gold-500 rounded-full animate-spin"></div>
        <span className="text-[10px] font-mono uppercase tracking-widest text-gold-500 animate-pulse">
          Calibrating Loom Database...
        </span>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-luxury-charcoal text-white font-sans selection:bg-gold-500 selection:text-luxury-charcoal">
        {/* Persistent Navigation */}
        <Navigation
          products={dbState.products}
          onOpenInquiry={handleOpenInquiry}
        />

        {/* Route views mapping */}
        <Routes>
          <Route
            path="/"
            element={
              <Home
                products={dbState.products}
                offers={dbState.offers}
                videos={dbState.videos}
                onOpenInquiry={handleOpenInquiry}
                cms={dbState.cms}
                faqs={dbState.faqs}
                testimonials={dbState.testimonials}
              />
            }
          />
          <Route
            path="/catalog"
            element={
              <SeatCovers
                products={dbState.products}
                categories={dbState.categories}
                brands={dbState.brands}
                models={dbState.models}
                onOpenInquiry={handleOpenInquiry}
                onAddToCompare={handleAddToCompare}
                compareList={compareList}
                onOpenCompare={() => setCompareOpen(true)}
              />
            }
          />
          <Route
            path="/catalog/:slug"
            element={
              <ProductDetails
                products={dbState.products}
                onOpenInquiry={handleOpenInquiry}
              />
            }
          />
          <Route path="/about" element={<About cms={dbState.cms} />} />
          <Route path="/gallery" element={<Gallery gallery={dbState.gallery} />} />
          <Route path="/videos" element={<Videos videos={dbState.videos} />} />
          <Route path="/offers" element={<Offers offers={dbState.offers} />} />
          <Route path="/contact" element={<Contact cms={dbState.cms} />} />
          <Route
            path="/admin"
            element={
              <Admin
                dbState={dbState}
                onRefreshState={fetchDatabaseState}
              />
            }
          />
        </Routes>

        {/* Persistent Footer */}
        <Footer />

        {/* Dynamic Action Modals */}
        <InquiryModal
          isOpen={inquiryOpen}
          onClose={() => setInquiryOpen(false)}
          prefilledMaterial={inquiryParams.material}
          prefilledColor={inquiryParams.color}
          prefilledBrand={inquiryParams.brand}
          prefilledModel={inquiryParams.model}
        />

        <CompareModal
          isOpen={compareOpen}
          onClose={() => setCompareOpen(false)}
          selectedProducts={compareList}
          onRemove={(id) => setCompareList((prev) => prev.filter((p) => p.id !== id))}
          onEnquire={(prod) => {
            setCompareOpen(false);
            handleOpenInquiry({
              material: prod.material,
              color: prod.colors[0],
              brand: prod.brand,
              model: prod.vehicleModels[0],
            });
          }}
        />
      </div>
    </BrowserRouter>
  );
}
