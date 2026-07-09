import React, { useState } from 'react';
import { Compass, Sparkles, ShieldCheck, HelpCircle, Check, ArrowRight } from 'lucide-react';

interface VisualizerProps {
  onOpenInquiry: (params?: { material?: string; color?: string }) => void;
}

const COLORS = [
  { name: 'Saddle Brown', hex: '#8B5A2B', text: 'text-amber-100', bg: 'bg-[#8B5A2B]', priceOffset: 50 },
  { name: 'Onyx Black', hex: '#111215', text: 'text-gray-100', bg: 'bg-[#111215]', priceOffset: 0 },
  { name: 'Alabaster White', hex: '#F0ECE3', text: 'text-gray-900', bg: 'bg-[#F0ECE3]', priceOffset: 80 },
  { name: 'Cream Beige', hex: '#DFD3C3', text: 'text-gray-900', bg: 'bg-[#DFD3C3]', priceOffset: 40 },
  { name: 'Charcoal Gray', hex: '#3E424B', text: 'text-gray-100', bg: 'bg-[#3E424B]', priceOffset: 20 },
  { name: 'Crimson Red', hex: '#800000', text: 'text-red-100', bg: 'bg-[#800000]', priceOffset: 60 },
];

const MATERIALS = [
  { name: 'Nappa Genuine Leather', desc: 'Bespoke full-grain European hide', basePrice: 699 },
  { name: 'Alcantara Sport Series', desc: 'Elite high-grip thermo composite', basePrice: 599 },
  { name: 'Aurora Premium PU', desc: 'Stain-resistant eco vegan leather', basePrice: 399 },
  { name: 'Breeze spacer mesh', desc: '3D high-vent cooling fibers', basePrice: 249 },
];

const STITCH_PATTERNS = [
  { name: 'Diamond Quilted', desc: 'Executive luxury double diamond embroidery', priceOffset: 50 },
  { name: 'Stealth Horizontal', desc: 'Minimalist clean horizontal padded slats', priceOffset: 0 },
  { name: 'Apex Sport Striping', desc: 'Contrast center speed racing striping', priceOffset: 30 },
];

export default function Visualizer({ onOpenInquiry }: VisualizerProps) {
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [selectedMaterial, setSelectedMaterial] = useState(MATERIALS[0]);
  const [selectedPattern, setSelectedPattern] = useState(STITCH_PATTERNS[0]);
  const [isFrontView, setIsFrontView] = useState(true);

  const calculatePrice = () => {
    return selectedMaterial.basePrice + selectedColor.priceOffset + selectedPattern.priceOffset;
  };

  const handleInquiry = () => {
    onOpenInquiry({
      material: selectedMaterial.name,
      color: selectedColor.name,
    });
  };

  return (
    <div className="bg-luxury-slate border border-white/5 rounded-3xl p-6 md:p-8 shadow-2xl overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Interactive Visualization Display */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span className="text-xs font-mono uppercase tracking-widest text-gold-400">Interactive Visualizer v3.5</span>
            </div>
            
            {/* View toggles */}
            <div className="flex bg-white/5 rounded-lg p-0.5 border border-white/5">
              <button
                onClick={() => setIsFrontView(true)}
                className={`px-3 py-1 text-[10px] uppercase font-bold rounded-md transition-all ${
                  isFrontView ? 'bg-gold-500 text-luxury-charcoal' : 'text-gray-400 hover:text-white'
                }`}
              >
                Front Cockpit
              </button>
              <button
                onClick={() => setIsFrontView(false)}
                className={`px-3 py-1 text-[10px] uppercase font-bold rounded-md transition-all ${
                  !isFrontView ? 'bg-gold-500 text-luxury-charcoal' : 'text-gray-400 hover:text-white'
                }`}
              >
                Rear Lounge
              </button>
            </div>
          </div>

          {/* Interactive Seat Render Stage */}
          <div className="relative w-full aspect-square md:aspect-[4/3] rounded-2xl bg-gradient-to-b from-[#13151b] to-luxury-charcoal border border-white/5 overflow-hidden flex items-center justify-center p-4">
            {/* Ambient car cabin lines backdrop */}
            <div className="absolute inset-0 opacity-15 pointer-events-none flex items-center justify-center">
              <svg className="w-full h-full p-6 text-white" fill="none" viewBox="0 0 400 300" stroke="currentColor" strokeWidth="0.5">
                {/* Windshield outline */}
                <path d="M 50,50 L 350,50 L 380,180 L 20,180 Z" />
                {/* Steering wheel */}
                {isFrontView && <circle cx="100" cy="140" r="35" />}
                {/* Rearview mirror */}
                <rect x="180" y="55" width="40" height="15" rx="3" />
              </svg>
            </div>

            {/* Dynamic Interactive Seat SVG */}
            <div className="relative w-full max-w-[280px] md:max-w-[340px] transition-transform duration-500 hover:scale-[1.02]">
              <svg viewBox="0 0 320 380" className="w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
                {/* Seat Shadow */}
                <ellipse cx="160" cy="360" rx="90" ry="15" fill="black" fillOpacity="0.4" />

                {/* Main Seat Back Cushion (Backrest) */}
                <path
                  d="M 100,50 C 100,50 160,35 220,50 C 245,60 250,120 245,180 C 240,240 230,280 230,280 L 90,280 C 90,280 80,240 75,180 C 70,120 75,60 100,50 Z"
                  fill={selectedColor.hex}
                  stroke="#222"
                  strokeWidth="2"
                  className="transition-colors duration-500"
                />

                {/* Headrest */}
                <path
                  d="M 125,12 C 125,12 160,5 195,12 C 208,16 210,38 195,44 C 180,48 140,48 125,44 C 110,38 112,16 125,12 Z"
                  fill={selectedColor.hex}
                  stroke="#222"
                  strokeWidth="2"
                  className="transition-colors duration-500"
                />
                {/* Headrest mount pegs */}
                <line x1="140" y1="42" x2="140" y2="52" stroke="#444" strokeWidth="4" />
                <line x1="180" y1="42" x2="180" y2="52" stroke="#444" strokeWidth="4" />

                {/* Bolsters (Inner side wings) */}
                {/* Left Bolster */}
                <path
                  d="M 90,50 Q 115,100 110,180 Q 105,250 90,280 C 90,280 80,240 75,180 C 70,120 75,60 90,50 Z"
                  fill={selectedColor.hex}
                  fillOpacity="0.85"
                  stroke="#333"
                  strokeWidth="1.5"
                  className="transition-colors duration-500"
                />
                {/* Right Bolster */}
                <path
                  d="M 230,50 Q 205,100 210,180 Q 215,250 230,280 C 230,280 240,240 245,180 C 250,120 245,60 230,50 Z"
                  fill={selectedColor.hex}
                  fillOpacity="0.85"
                  stroke="#333"
                  strokeWidth="1.5"
                  className="transition-colors duration-500"
                />

                {/* Seat Bottom Cushion */}
                <path
                  d="M 90,280 Q 160,270 230,280 C 250,290 260,320 250,345 C 240,360 215,365 160,365 C 105,365 80,360 70,345 C 60,320 70,290 90,280 Z"
                  fill={selectedColor.hex}
                  stroke="#222"
                  strokeWidth="2"
                  className="transition-colors duration-500"
                />

                {/* Stitch Patterns overlays */}
                {selectedPattern.name === 'Diamond Quilted' && (
                  <g stroke="#ffffff" strokeWidth="0.75" strokeDasharray="1,2" opacity="0.45" className="pointer-events-none">
                    {/* Backrest diamonds */}
                    <path d="M 120,70 L 200,150 M 140,70 L 210,140 M 160,70 L 220,130 M 120,90 L 190,160" />
                    <path d="M 200,70 L 120,150 M 180,70 L 110,140 M 160,70 L 100,130 M 210,90 L 140,160" />
                    <path d="M 120,170 L 200,250 M 140,170 L 210,240 M 160,170 L 220,230" />
                    <path d="M 200,170 L 120,250 M 180,170 L 110,240 M 160,170 L 100,230" />
                    {/* Bottom Cushion diamonds */}
                    <path d="M 110,295 L 210,345 M 130,290 L 220,335" />
                    <path d="M 210,295 L 110,345 M 190,290 L 100,335" />
                  </g>
                )}

                {selectedPattern.name === 'Stealth Horizontal' && (
                  <g stroke="#111" strokeWidth="1.5" opacity="0.5">
                    {/* Backrest slats */}
                    <line x1="112" y1="100" x2="208" y2="100" />
                    <line x1="110" y1="140" x2="210" y2="140" />
                    <line x1="108" y1="180" x2="212" y2="180" />
                    <line x1="110" y1="220" x2="210" y2="220" />
                    {/* Bottom Cushion slats */}
                    <line x1="98" y1="310" x2="222" y2="310" />
                    <line x1="100" y1="335" x2="220" y2="335" />
                  </g>
                )}

                {selectedPattern.name === 'Apex Sport Striping' && (
                  <g className="pointer-events-none">
                    {/* Contrast Speed Stripe down the middle */}
                    <path d="M 152,51 L 152,279 L 168,279 L 168,51 Z" fill="#E63946" opacity="0.9" />
                    <path d="M 152,281 L 152,364 L 168,364 L 168,281 Z" fill="#E63946" opacity="0.9" />
                    {/* Double needle thin side borders */}
                    <line x1="150" y1="51" x2="150" y2="279" stroke="#fff" strokeWidth="1" opacity="0.6" />
                    <line x1="170" y1="51" x2="170" y2="279" stroke="#fff" strokeWidth="1" opacity="0.6" />
                  </g>
                )}

                {/* Airbag tag detail */}
                {isFrontView && (
                  <g transform="translate(236, 150) rotate(12)">
                    <rect x="0" y="0" width="18" height="8" rx="2" fill="#222" stroke="#ffffff" strokeWidth="0.5" />
                    <text x="2" y="6" fill="#fff" fontSize="5" fontFamily="monospace" fontWeight="bold">AIRBAG</text>
                  </g>
                )}
              </svg>
            </div>

            {/* Ambient spec overlay labels */}
            <div className="absolute bottom-3 left-3 bg-luxury-charcoal/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/5 flex items-center gap-1.5 text-[10px] font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>OEM Laser Calibrated</span>
            </div>
          </div>
        </div>

        {/* Configuration Panel Controls */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold block mb-1">Tailoring Studio</span>
            <h3 className="font-display text-2xl font-bold text-white leading-tight">Configure Your Cabin</h3>
            <p className="text-gray-400 text-xs mt-1">
              Select premium leather variants, luxury quilting designs, and colors mapped directly for your premium car brand.
            </p>
          </div>

          {/* Step 1: Material Selection */}
          <div className="space-y-2">
            <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">Step 1: Elite Material</label>
            <div className="grid grid-cols-1 gap-2">
              {MATERIALS.map((mat) => (
                <div
                  key={mat.name}
                  onClick={() => setSelectedMaterial(mat)}
                  className={`flex items-center justify-between p-2.5 rounded-xl border transition-all cursor-pointer ${
                    selectedMaterial.name === mat.name
                      ? 'bg-gold-500/10 border-gold-500 text-white'
                      : 'bg-white/5 border-white/5 hover:border-white/10 text-gray-300'
                  }`}
                >
                  <div>
                    <h4 className="text-xs font-semibold">{mat.name}</h4>
                    <p className="text-[10px] text-gray-400">{mat.desc}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-gold-400">${mat.basePrice}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Step 2: Color Palette */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400">Step 2: Premium Color</label>
              <span className="text-xs font-semibold text-gold-400">{selectedColor.name}</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {COLORS.map((col) => (
                <button
                  key={col.name}
                  onClick={() => setSelectedColor(col)}
                  className={`w-9 h-9 rounded-full ${col.bg} border-2 relative transition-all ${
                    selectedColor.name === col.name ? 'border-gold-500 scale-110 shadow-lg shadow-gold-500/20' : 'border-white/10 hover:border-white/30'
                  }`}
                  title={`${col.name} (+$${col.priceOffset})`}
                >
                  {selectedColor.name === col.name && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <Check className={`w-4 h-4 ${col.name === 'Alabaster White' || col.name === 'Cream Beige' ? 'text-black' : 'text-white'}`} />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Stitching Patterns */}
          <div className="space-y-2">
            <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">Step 3: Embroidery Layout</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {STITCH_PATTERNS.map((pat) => (
                <div
                  key={pat.name}
                  onClick={() => setSelectedPattern(pat)}
                  className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col justify-between ${
                    selectedPattern.name === pat.name
                      ? 'bg-gold-500/10 border-gold-500 text-white'
                      : 'bg-white/5 border-white/5 hover:border-white/10 text-gray-300'
                  }`}
                >
                  <h4 className="text-[11px] font-bold">{pat.name.split(' ')[0]}</h4>
                  <p className="text-[9px] text-gray-400 leading-tight my-1">{pat.desc.split(' ').slice(0, 2).join(' ')}</p>
                  <span className="text-[10px] font-mono font-semibold text-gold-400">+${pat.priceOffset}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Total Configurator Pricing Summary & Checkout Inquiry CTA */}
          <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-4 bg-white/5 -mx-6 -mb-6 p-6">
            <div>
              <span className="text-[9px] font-mono uppercase tracking-wider text-gray-400 block">Est. Bespoke Price</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-mono font-bold text-white">${calculatePrice()}</span>
                <span className="text-[10px] text-gray-500">Fully Fitted</span>
              </div>
            </div>

            <button
              onClick={handleInquiry}
              className="bg-gold-500 hover:bg-gold-600 text-luxury-charcoal text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl transition-all duration-300 flex items-center gap-1.5 shadow-md shadow-gold-500/10 cursor-pointer"
            >
              Secure This Design
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
