import React from 'react';
import { X, Sparkles, AlertCircle, ShoppingBag, Send } from 'lucide-react';
import { Product } from '../types';

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProducts: Product[];
  onRemove: (id: string) => void;
  onEnquire: (prod: Product) => void;
}

export default function CompareModal({
  isOpen,
  onClose,
  selectedProducts,
  onRemove,
  onEnquire,
}: CompareModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-luxury-slate border border-white/10 rounded-3xl w-full max-w-4xl overflow-hidden relative shadow-2xl animate-fade-in my-8">
        {/* Glow accent */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl pointer-events-none"></div>

        {/* Modal Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-gold-500" />
            <h3 className="font-display text-lg sm:text-xl font-bold text-white uppercase tracking-wide">
              Compare Premium Collections
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-x-auto">
          {selectedProducts.length === 0 ? (
            <div className="text-center py-12 text-gray-400 space-y-3">
              <AlertCircle className="w-12 h-12 mx-auto text-gold-500/40" />
              <p className="text-xs font-medium">No seat covers added for comparison.</p>
              <p className="text-[10px] text-gray-500">Go to our Seat Covers page and select "Compare" on up to 3 covers to see them side-by-side.</p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="p-3 text-[10px] font-mono uppercase tracking-wider text-gray-400 w-1/4">Specification</th>
                  {selectedProducts.map((prod) => (
                    <th key={prod.id} className="p-3 w-1/4 relative group">
                      <button
                        onClick={() => onRemove(prod.id)}
                        className="absolute top-2 right-2 p-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-full transition-colors"
                        title="Remove from compare"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                      <img
                        src={prod.galleryImages[0]}
                        alt={prod.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-24 object-cover rounded-xl border border-white/5 mb-3"
                      />
                      <h4 className="text-xs font-bold text-white line-clamp-2">{prod.name}</h4>
                      <p className="text-[10px] text-gold-400 font-mono mt-1">${prod.offerPrice || prod.mrp}</p>
                    </th>
                  ))}
                  {/* Fill empty cells to preserve 4-column layout */}
                  {Array.from({ length: Math.max(0, 3 - selectedProducts.length) }).map((_, i) => (
                    <th key={i} className="p-3 w-1/4 border border-dashed border-white/5 rounded-2xl text-center text-[10px] text-gray-600">
                      Empty Slot. Add cover from catalogue.
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr>
                  <td className="p-3 text-[10px] font-mono uppercase tracking-wider text-gray-400">Material Fabric</td>
                  {selectedProducts.map((prod) => (
                    <td key={prod.id} className="p-3 text-xs text-white font-medium">{prod.material}</td>
                  ))}
                  {Array.from({ length: Math.max(0, 3 - selectedProducts.length) }).map((_, i) => (
                    <td key={i} className="p-3"></td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 text-[10px] font-mono uppercase tracking-wider text-gray-400">Airbag Certification</td>
                  {selectedProducts.map((prod) => (
                    <td key={prod.id} className="p-3 text-xs text-emerald-400 font-semibold">
                      ✓ Computer-Stitched Safety Seam
                    </td>
                  ))}
                  {Array.from({ length: Math.max(0, 3 - selectedProducts.length) }).map((_, i) => (
                    <td key={i} className="p-3"></td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 text-[10px] font-mono uppercase tracking-wider text-gray-400">Bespoke Fitting Warranty</td>
                  {selectedProducts.map((prod) => (
                    <td key={prod.id} className="p-3 text-xs text-white font-mono">{prod.warranty} Guarantee</td>
                  ))}
                  {Array.from({ length: Math.max(0, 3 - selectedProducts.length) }).map((_, i) => (
                    <td key={i} className="p-3"></td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 text-[10px] font-mono uppercase tracking-wider text-gray-400">Compatible Models</td>
                  {selectedProducts.map((prod) => (
                    <td key={prod.id} className="p-3 text-[11px] text-gray-400">
                      {prod.brand} • {prod.vehicleModels.join(', ')}
                    </td>
                  ))}
                  {Array.from({ length: Math.max(0, 3 - selectedProducts.length) }).map((_, i) => (
                    <td key={i} className="p-3"></td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 text-[10px] font-mono uppercase tracking-wider text-gray-400">Installation Hours</td>
                  {selectedProducts.map((prod) => (
                    <td key={prod.id} className="p-3 text-xs text-gray-300">
                      {prod.specifications.find(s => s.key.includes('Installation'))?.value || '2 - 3 Hours'}
                    </td>
                  ))}
                  {Array.from({ length: Math.max(0, 3 - selectedProducts.length) }).map((_, i) => (
                    <td key={i} className="p-3"></td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 text-[10px] font-mono uppercase tracking-wider text-gray-400">Bespoke Execution</td>
                  {selectedProducts.map((prod) => (
                    <td key={prod.id} className="p-3">
                      <button
                        onClick={() => onEnquire(prod)}
                        className="bg-gold-500 hover:bg-gold-600 text-luxury-charcoal text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                      >
                        <Send className="w-3 h-3" /> Enquire
                      </button>
                    </td>
                  ))}
                  {Array.from({ length: Math.max(0, 3 - selectedProducts.length) }).map((_, i) => (
                    <td key={i} className="p-3"></td>
                  ))}
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
