import React, { useState } from 'react';
import { Play, Sparkles, Clock, Search, Filter } from 'lucide-react';
import { Video } from '../types';

interface VideosProps {
  videos: Video[];
}

export default function Videos({ videos }: VideosProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Videos' },
    { id: 'installation', label: 'Installation Guides' },
    { id: 'review', label: 'Owner Reviews' },
    { id: 'demo', label: 'Product Quality Tests' },
    { id: 'tour', label: 'Factory Tours' },
  ];

  const filteredVideos = videos.filter((vid) => {
    const matchCategory = selectedCategory === 'all' || vid.category === selectedCategory;
    const matchSearch = searchQuery.trim() === '' || 
      vid.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vid.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="pt-24 pb-16 space-y-12">
      {/* Page Title Banner */}
      <section className="bg-gradient-to-r from-luxury-slate to-luxury-charcoal border-b border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold block">Video Demonstration Hub</span>
              <h1 className="font-display text-4xl font-bold text-white tracking-tight uppercase">THE VIDEO LOUNGE</h1>
              <p className="text-gray-400 text-xs sm:text-sm max-w-xl leading-relaxed">
                Watch detailed walkthroughs, extreme material durability tests, step-by-step custom fitting tutorials, and owner feedback clips.
              </p>
            </div>

            {/* Video Search */}
            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 flex items-center gap-2 max-w-sm w-full">
              <Search className="w-4 h-4 text-gray-400 shrink-0" />
              <input
                type="text"
                placeholder="Search videos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-xs text-white focus:outline-none w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Category Toggles */}
        <div className="flex flex-wrap gap-2 border-b border-white/5 pb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-gold-500 text-luxury-charcoal font-bold'
                  : 'bg-white/5 border border-white/5 text-gray-400 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Video Cards Grid */}
        {filteredVideos.length === 0 ? (
          <p className="text-center text-xs text-gray-500 py-12">No media clips found matching your parameters.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {filteredVideos.map((vid) => (
              <div
                key={vid.id}
                className="bg-luxury-slate border border-white/5 rounded-2xl overflow-hidden group shadow-xl relative"
              >
                <div className="relative aspect-video">
                  <img
                    src={vid.thumbnailUrl}
                    alt={vid.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-500"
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
                  <span className="absolute bottom-3 right-3 bg-black/75 text-[10px] text-gray-300 font-mono px-2 py-0.5 rounded border border-white/5">
                    {vid.duration}
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <span className="text-[9px] font-mono uppercase tracking-wider text-gold-500 font-bold block">
                    {vid.category} Walkthrough
                  </span>
                  <h3 className="text-sm font-bold text-white line-clamp-1">{vid.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">{vid.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
