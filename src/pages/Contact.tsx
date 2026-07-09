import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, CheckCircle2, AlertCircle } from 'lucide-react';

interface ContactProps {
  cms: any;
}

export default function Contact({ cms }: ContactProps) {
  const contact = cms?.contact || {
    email: 'sales@benimseatcovers.com',
    phone: '+1 (800) 555-SEAT',
    whatsApp: '+18005557328',
    address: '742 Luxury Auto Row, Suite 100, Silicon Valley, CA 94025',
    googleMapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3168.6392949774673!2d-122.14384112347209!3d37.446845331201944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fbc0430db88e7%3A0x2f601b02b55fbe9!2sPalo%20Alto%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus',
    businessHours: [
      { days: 'Monday - Friday', hours: '9:00 AM - 7:00 PM' },
      { days: 'Saturday', hours: '10:00 AM - 5:00 PM' },
      { days: 'Sunday', hours: 'Closed (Digital Support Active)' }
    ],
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    vehicleBrand: 'Tesla',
    vehicleModel: '',
    vehicleYear: '2025',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.vehicleModel) {
      setError('Please provide all necessary vehicle and contact specifications.');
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
        setSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          vehicleBrand: 'Tesla',
          vehicleModel: '',
          vehicleYear: '2025',
          message: '',
        });
      } else {
        const errData = await response.json();
        setError(errData.error || 'Submission failed. Please try again.');
      }
    } catch (e) {
      setError('Connection failure. Please verify backend state.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 pb-16 space-y-16">
      {/* Title Banner */}
      <section className="bg-gradient-to-r from-luxury-slate to-luxury-charcoal border-b border-white/5 py-16 text-center space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold block">Establish Connection</span>
        <h1 className="font-display text-4xl font-bold text-white tracking-tight uppercase">CONTACT AUTOMOTIVE STUDIO</h1>
        <p className="text-gray-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
          Need special colors or custom embroidery? Contact our executive showroom directly or submit an inquiry to speak with an master automotive tailor.
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Quick Info details (Left - 5 columns) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-luxury-slate border border-white/5 rounded-3xl p-6 space-y-6">
              <h3 className="font-display text-lg font-bold text-white uppercase tracking-wide">Studio Coordinates</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3 text-xs text-gray-300">
                  <MapPin className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block uppercase">Corporate Showroom</span>
                    <span className="text-gray-400 mt-1 block">{contact.address}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-gray-300">
                  <Phone className="w-5 h-5 text-gold-500 shrink-0" />
                  <div>
                    <span className="font-bold text-white block uppercase">Phone Line</span>
                    <a href={`tel:${contact.phone}`} className="text-gold-400 hover:underline mt-1 block font-mono font-bold">{contact.phone}</a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-gray-300">
                  <Mail className="w-5 h-5 text-gold-500 shrink-0" />
                  <div>
                    <span className="font-bold text-white block uppercase">Executive Support</span>
                    <a href={`mailto:${contact.email}`} className="text-gold-400 hover:underline mt-1 block font-mono">{contact.email}</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Showroom Hours */}
            <div className="bg-luxury-slate border border-white/5 rounded-3xl p-6 space-y-4">
              <h3 className="font-display text-lg font-bold text-white uppercase tracking-wide flex items-center gap-2">
                <Clock className="w-5 h-5 text-gold-500" /> Opening Hours
              </h3>
              <div className="space-y-2 text-xs">
                {contact.businessHours.map((h: any, idx: number) => (
                  <div key={idx} className="flex justify-between py-1 border-b border-white/5 last:border-0">
                    <span className="text-gray-400 font-medium">{h.days}</span>
                    <span className="text-white font-mono font-semibold">{h.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sticky Floating CTA Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`https://wa.me/${contact.whatsApp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl text-xs text-center uppercase tracking-wider flex items-center justify-center gap-2"
              >
                Chat on WhatsApp
              </a>
              <a
                href={`tel:${contact.phone}`}
                className="border border-white/20 hover:border-white/40 text-white font-bold py-3.5 rounded-xl text-xs text-center uppercase tracking-wider flex items-center justify-center gap-2"
              >
                Call Support
              </a>
            </div>
          </div>

          {/* Interactive Form Capture (Right - 7 columns) */}
          <div className="lg:col-span-7 bg-luxury-slate border border-white/5 rounded-3xl p-6 md:p-8 space-y-6">
            <h3 className="font-display text-xl font-bold text-white uppercase tracking-wide">Bespoke Inquiry Form</h3>

            {success ? (
              <div className="p-8 text-center space-y-4 bg-white/5 rounded-2xl border border-emerald-500/20">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="font-display text-lg font-bold text-white">Message Dispatched Successfully</h4>
                <p className="text-xs text-gray-400 leading-relaxed max-w-sm mx-auto">
                  Thank you! An automotive designer is reviewing your vehicle details and will touch base with matching fabric swatches within a few business hours.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="bg-gold-500 hover:bg-gold-600 text-luxury-charcoal text-xs font-bold uppercase tracking-wider py-2 px-6 rounded-lg"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] text-gray-400 block mb-1">Your Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Fardin Shaikh"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-400 block mb-1">Contact Phone *</label>
                    <input
                      type="tel"
                      placeholder="e.g. +1 (555) 019-9122"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] text-gray-400 block mb-1">Email Address *</label>
                  <input
                    type="email"
                    placeholder="e.g. fardin@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                    required
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-[10px] text-gray-400 block mb-1">Brand Name *</label>
                    <select
                      value={formData.vehicleBrand}
                      onChange={(e) => setFormData({ ...formData, vehicleBrand: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                    >
                      {['Tesla', 'BMW', 'Mercedes-Benz', 'Audi', 'Toyota', 'Honda', 'Hyundai', 'Mahindra', 'Tata', 'Kia'].map((br) => (
                        <option key={br} value={br} className="bg-luxury-slate text-white">{br}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-400 block mb-1">Model Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Model Y"
                      value={formData.vehicleModel}
                      onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                      required
                    />
                  </div>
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
                </div>

                <div>
                  <label className="text-[10px] text-gray-400 block mb-1">Custom Styling Requirements</label>
                  <textarea
                    rows={4}
                    placeholder="Let us know what fabrics, colors, or doorstep fitting timings suit you."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gold-500 hover:bg-gold-600 disabled:bg-gold-800 disabled:text-gray-500 text-luxury-charcoal font-bold uppercase tracking-wider py-3.5 rounded-xl transition-all text-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  {loading ? 'Transmitting details...' : 'Transmit Specifications to Studio'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Embedded Google Map Iframe */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl h-[400px]">
          <iframe
            src={contact.googleMapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Benim Showroom Location Map"
          ></iframe>
        </div>
      </section>
    </div>
  );
}
