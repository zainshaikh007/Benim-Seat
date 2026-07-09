import React from 'react';
import { Compass, ShieldCheck, Award, Wrench, Users, ShieldAlert, Layers } from 'lucide-react';

interface AboutProps {
  cms: any;
}

export default function About({ cms }: AboutProps) {
  const about = cms?.about || {
    story: 'Founded with a singular vision to disrupt the premium automotive aftermarket, Benim Seat Covers represents the perfect marriage of standard heritage sewing and futuristic laser cutting technologies. We believe that your car cabin is an extension of your living space and deserves the same luxury, tailoring, and touch as a bespoke executive office.',
    mission: 'To craft high-performance, precision-tailored automotive seat covers that seamlessly integrate state-of-the-art airbag safety, premium thermal comfort, and eco-conscious luxury materials.',
    vision: 'To be globally recognized as the gold standard in premium, custom-fitted vehicle luxury accessories, raising the bar for interior comfort, beauty, and durability.',
    timeline: [
      { year: '2018', title: 'The Sewing Studio Spark', description: 'Benim begins as a small boutique automotive leather styling studio catering to custom supercars in Frankfurt.' },
      { year: '2020', title: '3D Laser Mapping Integration', description: 'We digitized our entire pattern database using 3D millimeter laser scanners, ensuring flawless fit ratios.' },
      { year: '2022', title: 'Airbag Certified Sewing Systems', description: 'Fully commercialized our Airbag-Safe computerized stitch sewing technology, passing rigid EU crash testing.' },
      { year: '2025', title: 'Global Expansion & Next-Gen Vegan Materials', description: 'Opened state-of-the-art digital distribution centers and launched our industry-leading high-tensile vegan Nappa line.' }
    ],
    achievements: [
      { title: 'Premium Vehicles Styled', count: '50K+' },
      { title: 'Safety Crash Certifications', count: '4' },
      { title: 'Global Tailor Masters', count: '120+' },
      { title: 'Premium Custom Outlets', count: '15+' }
    ]
  };

  return (
    <div className="pt-24 pb-16 space-y-24">
      {/* Title block */}
      <section className="bg-gradient-to-r from-luxury-slate to-luxury-charcoal border-b border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold block">Since 2018</span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight">THE CRAFT STORY OF BENIM</h1>
          <p className="text-gray-400 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            Uniting German engineering precision, bespoke hand-guided sewing, and elite space-age materials to elevate every automotive journey.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Story Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-[10px] font-mono uppercase tracking-widest text-gold-500 font-bold block">Heritage Meets Digital</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight uppercase">Bespoke Millimeter Tailoring</h2>
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">{about.story}</p>
            <div className="flex gap-4">
              <div className="p-4 bg-white/5 border border-white/5 rounded-2xl flex-1 text-center">
                <span className="font-mono text-xl font-bold text-gold-400">100%</span>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Laser Calibrated</p>
              </div>
              <div className="p-4 bg-white/5 border border-white/5 rounded-2xl flex-1 text-center">
                <span className="font-mono text-xl font-bold text-gold-400">Airbag</span>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Tear-stitch certified</p>
              </div>
            </div>
          </div>
          <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop" // factory precision hand sewing
              alt="Tailor Hand Sewing Leather"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Mission & Vision Bento */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-luxury-slate border border-white/5 rounded-3xl p-8 space-y-4">
            <div className="p-3 bg-gold-500/10 rounded-2xl w-12 h-12 flex items-center justify-center">
              <Award className="w-6 h-6 text-gold-500" />
            </div>
            <h3 className="font-display text-xl font-bold text-white uppercase tracking-wider">Our Core Mission</h3>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{about.mission}</p>
          </div>

          <div className="bg-luxury-slate border border-white/5 rounded-3xl p-8 space-y-4">
            <div className="p-3 bg-gold-500/10 rounded-2xl w-12 h-12 flex items-center justify-center">
              <Compass className="w-6 h-6 text-gold-500" />
            </div>
            <h3 className="font-display text-xl font-bold text-white uppercase tracking-wider">Our Futuristic Vision</h3>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{about.vision}</p>
          </div>
        </section>

        {/* Achievements counters */}
        <section className="bg-white/5 rounded-3xl p-8 border border-white/5 text-center">
          <h3 className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold mb-8">Corporate Benchmarks</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {about.achievements.map((ach: any, idx: number) => (
              <div key={idx} className="space-y-2">
                <span className="font-mono text-3xl font-bold text-white">{ach.count}</span>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">{ach.title}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline innovation milestones */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold block mb-1">Corporate Milestones</span>
            <h2 className="font-display text-3xl font-bold text-white tracking-tight">Timeline of Innovation</h2>
          </div>

          <div className="relative border-l border-white/10 ml-4 md:ml-32 pl-8 space-y-12">
            {about.timeline.map((item: any, idx: number) => (
              <div key={idx} className="relative space-y-2 group">
                {/* Bullet point accent */}
                <div className="absolute -left-12 top-1.5 w-4 h-4 rounded-full bg-luxury-charcoal border-2 border-gold-500 group-hover:bg-gold-500 transition-colors"></div>
                <span className="font-mono text-sm font-bold text-gold-400">{item.year}</span>
                <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wide">{item.title}</h4>
                <p className="text-gray-400 text-xs max-w-2xl leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
