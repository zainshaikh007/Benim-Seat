import React, { useState } from 'react';
import { Sparkles, Maximize2, ArrowRight, Play, Eye } from 'lucide-react';
import { GalleryItem } from '../types';

interface GalleryProps {
  gallery: GalleryItem[];
}

export default function Gallery({ gallery }: GalleryProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedMedia, setSelectedMedia] = useState<GalleryItem | null>(null);

  const filters = [
    { id: 'all', label: 'All Portfolio' },
    { id: 'luxury', label: 'Luxury Collection' },
    { id: 'customer_cars', label: 'Customer Cars' },
    { id: 'before_after', label: 'Before & After' },
    { id: 'installation', label: 'Installation Craft' },
  ];

  const filteredMedia = gallery.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  return (
    <div className="pt-24 pb-16 space-y-12">
      {/* Page Title Banner */}
      <section className="bg-gradient-to-r from-luxury-slate to-luxury-charcoal border-b border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold block">Cabin Showcase Studio</span>
          <h1 className="font-display text-4xl font-bold text-white tracking-tight uppercase">THE LUXURY GALLERY</h1>
          <p className="text-gray-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Witness the pristine, wrinkle-free precision fitting, handcrafted leathers, and real transformations executed by Benim automotive masters.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Category Toggles */}
        <div className="flex flex-wrap justify-center gap-2 border-b border-white/5 pb-6">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                activeFilter === f.id
                  ? 'bg-gold-500 text-luxury-charcoal font-bold'
                  : 'bg-white/5 border border-white/5 text-gray-400 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Masonry Grid List */}
        {filteredMedia.length === 0 ? (
          <p className="text-center text-xs text-gray-500 py-12">No portfolio assets in this category yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMedia.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedMedia(item)}
                className="bg-luxury-slate border border-white/5 rounded-2xl overflow-hidden group relative aspect-[4/3] cursor-pointer shadow-xl"
              >
                {/* Media Image */}
                <img
                  src={item.mediaUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-gold-400 font-bold mb-1">
                    {item.category.replace('_', ' ')}
                  </span>
                  <h3 className="text-xs font-bold text-white line-clamp-1">{item.title}</h3>
                  <div className="mt-2.5 flex items-center gap-1 text-[10px] font-mono text-gray-400">
                    <Eye className="w-3.5 h-3.5" />
                    <span>Expand view</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox pop up */}
      {selectedMedia && (
        <div
          onClick={() => setSelectedMedia(null)}
          className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
        >
          <div className="relative max-w-4xl w-full max-h-[85vh] overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            <button
              onClick={() => setSelectedMedia(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/80 hover:bg-black text-white rounded-full transition-colors"
            >
              Close (X)
            </button>
            <img
              src={selectedMedia.mediaUrl}
              alt={selectedMedia.title}
              referrerPolicy="no-referrer"
              className="w-full h-full max-h-[80vh] object-contain mx-auto"
            />
            <div className="bg-luxury-slate/90 p-4 border-t border-white/5 flex items-center justify-between text-xs">
              <div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-gold-400 block">
                  {selectedMedia.category.replace('_', ' ')}
                </span>
                <span className="font-bold text-white">{selectedMedia.title}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
