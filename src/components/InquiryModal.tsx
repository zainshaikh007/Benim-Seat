import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle, ShieldCheck, Phone, Mail, Sparkles, HelpCircle } from 'lucide-react';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledMaterial?: string;
  prefilledColor?: string;
  prefilledBrand?: string;
  prefilledModel?: string;
}

const BRANDS = [
  'Tesla', 'BMW', 'Mercedes-Benz', 'Audi', 'Toyota', 'Honda', 'Hyundai', 'Mahindra', 'Tata', 'Kia'
];

export default function InquiryModal({
  isOpen,
  onClose,
  prefilledMaterial = '',
  prefilledColor = '',
  prefilledBrand = '',
  prefilledModel = '',
}: InquiryModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    vehicleBrand: '',
    vehicleModel: '',
    vehicleYear: '2025',
    message: '',
    materialInterest: '',
    colorInterest: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  // Sync prefilled parameters when modal loads
  useEffect(() => {
    if (isOpen) {
      setFormData({
        name: '',
        email: '',
        phone: '',
        vehicleBrand: prefilledBrand || BRANDS[0],
        vehicleModel: prefilledModel || '',
        vehicleYear: '2025',
        message: prefilledMaterial
          ? `Hello, I would like to enquire about custom seat covers. Interested in ${prefilledMaterial} in ${prefilledColor} color.`
          : 'Hello, I want to request a free premium material sample and doorstep fitting consultation.',
        materialInterest: prefilledMaterial || 'Nappa Leather',
        colorInterest: prefilledColor || 'Saddle Brown',
      });
      setSubmitted(false);
      setError('');
    }
  }, [isOpen, prefilledMaterial, prefilledColor, prefilledBrand, prefilledModel]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.vehicleBrand || !formData.vehicleModel) {
      setError('Please provide all vehicle and contact details.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        const errData = await response.json();
        setError(errData.error || 'Submission failed. Please try again.');
      }
    } catch (e) {
      setError('Connection to automotive server failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-luxury-slate border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden relative shadow-2xl animate-fade-in my-8">
        {/* Glow accent */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Modal Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-gold-500" />
            <h3 className="font-display text-lg sm:text-xl font-bold text-white uppercase tracking-wide">
              Bespoke Inquiry Studio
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
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8 text-emerald-400" />
              </div>
              <h4 className="font-display text-xl font-bold text-white">Your Request is Registered</h4>
              <p className="text-xs text-gray-400 leading-relaxed max-w-xs mx-auto">
                Thank you, <span className="text-gold-400 font-semibold">{formData.name}</span>. An elite Benim styling designer will call your phone (<span className="text-white">{formData.phone}</span>) within 4 hours to confirm your vehicle pattern and coordinate your free doorstep fitting.
              </p>
              <div className="pt-4 flex items-center justify-center gap-2 text-[10px] text-gray-500">
                <ShieldCheck className="w-4 h-4 text-gold-500" />
                <span>Certified OEM Safety Integrity Guard Active</span>
              </div>
              <button
                onClick={onClose}
                className="mt-6 w-full bg-gold-500 hover:bg-gold-600 text-luxury-charcoal font-bold uppercase tracking-wider py-3 rounded-xl transition-all text-xs cursor-pointer"
              >
                Return to Gallery
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Vehicle Specifications */}
              <div className="space-y-3">
                <h4 className="text-[10px] font-mono uppercase tracking-wider text-gold-500 font-bold">1. Vehicle Specification</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] text-gray-400 block mb-1">Brand Name *</label>
                    <select
                      value={formData.vehicleBrand}
                      onChange={(e) => setFormData({ ...formData, vehicleBrand: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                    >
                      {BRANDS.map((br) => (
                        <option key={br} value={br} className="bg-luxury-slate text-white">{br}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-400 block mb-1">Model Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Model Y or C-Class"
                      value={formData.vehicleModel}
                      onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-[10px] text-gray-400 block mb-1">Vehicle Year *</label>
                    <select
                      value={formData.vehicleYear}
                      onChange={(e) => setFormData({ ...formData, vehicleYear: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                    >
                      {['2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018'].map((yr) => (
                        <option key={yr} value={yr} className="bg-luxury-slate text-white">{yr}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-400 block mb-1">Material Interest</label>
                    <input
                      type="text"
                      value={formData.materialInterest}
                      onChange={(e) => setFormData({ ...formData, materialInterest: e.target.value })}
                      placeholder="e.g. Nappa Leather"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-400 block mb-1">Color Shade</label>
                    <input
                      type="text"
                      value={formData.colorInterest}
                      onChange={(e) => setFormData({ ...formData, colorInterest: e.target.value })}
                      placeholder="e.g. Saddle Brown"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                    />
                  </div>
                </div>
              </div>

              {/* Customer Contact Details */}
              <div className="space-y-3 pt-2">
                <h4 className="text-[10px] font-mono uppercase tracking-wider text-gold-500 font-bold">2. Personal Coordinates</h4>
                <div className="space-y-2.5">
                  <div>
                    <label className="text-[10px] text-gray-400 block mb-1">Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Fardin Shaikh"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] text-gray-400 block mb-1">Contact Phone *</label>
                      <input
                        type="tel"
                        placeholder="e.g. +1 555-0199"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-gray-400 block mb-1">Email Address *</label>
                      <input
                        type="email"
                        placeholder="fardin@gmail.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] text-gray-400 block mb-1">Bespoke Fitting Requirements</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Include matching 7D mats, premium stitching details, or requests for doorstep samples."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500 resize-none"
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gold-500 hover:bg-gold-600 disabled:bg-gold-800 disabled:text-gray-500 text-luxury-charcoal font-bold uppercase tracking-wider py-3 rounded-xl transition-all text-xs flex items-center justify-center gap-2 mt-4 cursor-pointer"
              >
                {loading ? (
                  <span>Transmitting Specifications...</span>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Specifications to Studio</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-4 text-[10px] text-gray-500 text-center pt-2">
                <span>✓ 5-Year Luxury Warranty</span>
                <span>•</span>
                <span>✓ Direct Loom Shipment</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
