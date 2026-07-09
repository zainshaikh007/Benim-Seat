import React, { useState, useEffect } from 'react';
import { BadgePercent, Clock, Copy, Sparkles, AlertCircle, ShoppingBag } from 'lucide-react';
import { Offer } from '../types';

interface OffersProps {
  offers: Offer[];
}

export default function Offers({ offers }: OffersProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState({ days: 12, hours: 8, minutes: 42, seconds: 15 });

  // Simple simulated ticking countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        } else {
          return { days: 12, hours: 8, minutes: 42, seconds: 15 }; // reset for loop demo
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 3000);
  };

  const activeOffers = offers.filter((o) => o.active);

  return (
    <div className="pt-24 pb-16 space-y-12">
      {/* Page Title Banner */}
      <section className="bg-gradient-to-r from-luxury-slate to-luxury-charcoal border-b border-white/5 py-16 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-3xl mx-auto px-4 space-y-4 relative z-10">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold block">Exclusive Seasonal Access</span>
          <h1 className="font-display text-4xl font-bold text-white tracking-tight uppercase">SPECIAL OFFERS</h1>
          <p className="text-gray-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Register for private deals, festival codes, and custom combination savings on your next luxury cabin fitting.
          </p>

          {/* Countdown timer ticker */}
          <div className="flex justify-center gap-4 pt-4">
            {Object.entries(timeLeft).map(([label, val]) => (
              <div key={label} className="bg-luxury-charcoal/80 border border-white/5 rounded-2xl p-3 w-16 sm:w-20 text-center">
                <span className="font-mono text-xl sm:text-2xl font-bold text-gold-400 block">{String(val).padStart(2, '0')}</span>
                <span className="text-[9px] uppercase tracking-widest text-gray-500 block">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offers Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {activeOffers.length === 0 ? (
          <p className="text-center text-xs text-gray-500 py-12">No active discount campaigns right now. Keep checking!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {activeOffers.map((off) => (
              <div
                key={off.id}
                className="bg-luxury-slate border border-white/5 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between"
              >
                <div className="relative aspect-video">
                  <img src={off.bannerUrl} alt={off.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-slate via-transparent to-transparent"></div>
                  <span className="absolute top-4 left-4 bg-red-600 text-white font-mono text-xs font-bold px-3 py-1 rounded-full uppercase">
                    Save {off.discountValue}%
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1 text-[10px] text-gold-400 font-mono uppercase tracking-widest">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Valid until {off.expiryDate}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white uppercase">{off.title}</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">{off.description}</p>
                  </div>

                  {/* Coupon Copier box */}
                  <div className="bg-luxury-charcoal border border-white/5 rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] text-gray-500 block uppercase font-mono">Use Promo Code</span>
                      <span className="text-xs font-mono font-bold text-white">{off.couponCode}</span>
                    </div>
                    <button
                      onClick={() => handleCopyCode(off.couponCode)}
                      className="bg-white/5 hover:bg-gold-500 hover:text-luxury-charcoal text-gray-300 font-semibold p-2 rounded-lg text-xs transition-colors cursor-pointer"
                    >
                      {copiedCode === off.couponCode ? 'Copied ✓' : 'Copy Code'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
