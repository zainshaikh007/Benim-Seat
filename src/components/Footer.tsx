import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight, Instagram, Youtube, Facebook, Linkedin, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer id="main-footer" className="bg-luxury-slate border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand & Newsletter */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <span className="font-display font-bold text-2xl tracking-wider text-white">BENIM</span>
              <span className="text-[9px] font-mono tracking-widest text-gold-500 border border-gold-500/30 px-1.5 py-0.5 rounded uppercase">Bespoke</span>
            </Link>
            <p className="text-gray-400 text-xs leading-relaxed">
              Tailoring the world's finest automotive cabins. 3D laser-mapped precision, computer-aided airbag safety, and unmatched luxury materials.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Join The Elite Club</h4>
              <p className="text-[10px] text-gray-500">Subscribe for custom launch previews and exclusive private deals.</p>
              <div className="flex bg-white/5 border border-white/10 rounded-lg p-1 max-w-sm">
                <input
                  type="email"
                  placeholder="Your executive email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent text-xs text-white focus:outline-none px-2 py-1.5 w-full"
                  required
                />
                <button
                  type="submit"
                  className="bg-gold-500 hover:bg-gold-600 text-luxury-charcoal p-1.5 rounded-md transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {subscribed && (
                <p className="text-[11px] text-gold-400 animate-pulse font-medium">
                  Welcome to Benim Inner Circle. Check your inbox soon.
                </p>
              )}
            </form>
          </div>

          {/* Quick Collection links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">Collections</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/catalog?material=Nappa+Leather" className="text-gray-400 hover:text-gold-400 text-xs transition-colors">
                  Monarch Genuine Nappa
                </Link>
              </li>
              <li>
                <Link to="/catalog?category=Alcantara+Sport+Series" className="text-gray-400 hover:text-gold-400 text-xs transition-colors">
                  Stealth Racing Alcantara
                </Link>
              </li>
              <li>
                <Link to="/catalog?material=PU+Leather" className="text-gray-400 hover:text-gold-400 text-xs transition-colors">
                  Aurora Vegan PU Leather
                </Link>
              </li>
              <li>
                <Link to="/catalog?material=Fabric" className="text-gray-400 hover:text-gold-400 text-xs transition-colors">
                  Breeze Aero Spacer Mesh
                </Link>
              </li>
              <li>
                <Link to="/catalog?collection=Premium" className="text-gray-400 hover:text-gold-400 text-xs transition-colors">
                  Executive Suite Custom Fits
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Support Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">Information</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-gold-400 text-xs transition-colors">
                  Bespoke Craft Story
                </Link>
              </li>
              <li>
                <Link to="/videos" className="text-gray-400 hover:text-gold-400 text-xs transition-colors">
                  Installation Masterclass
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-gray-400 hover:text-gold-400 text-xs transition-colors">
                  Customer Cars Gallery
                </Link>
              </li>
              <li>
                <Link to="/offers" className="text-gray-400 hover:text-gold-400 text-xs transition-colors">
                  Active Seasonal Offers
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-gold-400 text-xs transition-colors">
                  Locate Studio Dealer
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details & Socials */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">Automotive Studio</h3>
            <div className="flex items-start space-x-3 text-xs text-gray-400">
              <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
              <span>742 Luxury Auto Row, Suite 100, Silicon Valley, CA 94025</span>
            </div>
            <div className="flex items-center space-x-3 text-xs text-gray-400">
              <Phone className="w-4 h-4 text-gold-500 shrink-0" />
              <a href="tel:+18005557328" className="hover:text-gold-400 transition-colors">+1 (800) 555-SEAT</a>
            </div>
            <div className="flex items-center space-x-3 text-xs text-gray-400">
              <Mail className="w-4 h-4 text-gold-500 shrink-0" />
              <a href="mailto:sales@benimseatcovers.com" className="hover:text-gold-400 transition-colors">sales@benim.com</a>
            </div>
            
            <div className="pt-4 flex items-center space-x-4">
              <a href="https://instagram.com" className="p-2 bg-white/5 hover:bg-gold-500 hover:text-luxury-charcoal rounded-full text-gray-400 transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" className="p-2 bg-white/5 hover:bg-gold-500 hover:text-luxury-charcoal rounded-full text-gray-400 transition-all">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" className="p-2 bg-white/5 hover:bg-gold-500 hover:text-luxury-charcoal rounded-full text-gray-400 transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" className="p-2 bg-white/5 hover:bg-gold-500 hover:text-luxury-charcoal rounded-full text-gray-400 transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom, safety guarantee, copyright */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-gold-500" />
            <span>OEM Airbag Integrity & Thread Sewing Safety Certified</span>
          </div>
          <div>
            <p>© {new Date().getFullYear()} Benim Seat Covers Inc. Handcrafted Luxury. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
