import React, { useState } from 'react';
import { Sparkles, Scissors, Clock, Check, Calendar } from 'lucide-react';

export default function ServicesMenu({ onOpenBookingModal }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Hair Artistry', 'Color & Balayage', 'Treatments & Spa', 'Gentlemen', 'Bridal'];

  const services = [
    {
      category: 'Hair Artistry',
      name: 'Bespoke Precision Haircut & Styling',
      time: '60 mins',
      price: '$85+',
      desc: 'Personalized face-contour analysis, detox shampoo wash, custom cut, and signature blowout.'
    },
    {
      category: 'Color & Balayage',
      name: 'Sun-Kissed French Balayage',
      time: '180 mins',
      price: '$240+',
      desc: 'Hand-painted dimensional blonde and caramel ribbons, gloss glaze, and Olaplex bond repair.'
    },
    {
      category: 'Color & Balayage',
      name: 'Full Foil Highlights & Custom Toner',
      time: '150 mins',
      price: '$195+',
      desc: 'Seamless root-to-end brightening with personalized cool ash or warm golden toner.'
    },
    {
      category: 'Treatments & Spa',
      name: 'Japanese Botanical Head Spa Therapy',
      time: '75 mins',
      price: '$120',
      desc: 'Scalp micro-exfoliation, warm cascading water halo, pressure-point massage, and deep hair mask.'
    },
    {
      category: 'Treatments & Spa',
      name: 'Liquid Gold Keratin Smoothing Treatment',
      time: '120 mins',
      price: '$220+',
      desc: 'Eliminates 95% of frizz, enhances radiant mirror shine, and seals cuticles for up to 4 months.'
    },
    {
      category: 'Gentlemen',
      name: 'Executive Cut & Hot Towel Beard Sculpt',
      time: '50 mins',
      price: '$65',
      desc: 'Precision razor fade, essential oil hot towel compress, and organic beard oil conditioning.'
    },
    {
      category: 'Bridal',
      name: 'Haute Bridal Couture Hair & Glow Makeup',
      time: '180 mins',
      price: '$350+',
      desc: 'Red-carpet bridal updo, long-lasting luxury airbrush makeup, and hair accessory placement.'
    }
  ];

  const filtered = activeCategory === 'All'
    ? services
    : services.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="py-24 md:py-32 relative bg-[#0E0C0D] border-y border-[#D4AF37]/20 overflow-hidden">
      <div className="site-container relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-xs font-mono font-bold text-[#F3E5AB] uppercase tracking-widest mb-4">
            <Sparkles size={13} className="text-[#D4AF37]" />
            <span>THE SERVICE COLLECTION</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-4">
            Artistry & <span className="text-[#D4AF37]">Care.</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#A3969B] max-w-xl mx-auto leading-relaxed">
            Every appointment begins with a one-on-one consultation with our senior stylists using top-tier botanical products.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === c
                  ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/30 font-black scale-105'
                  : 'bg-[#181416] text-[#A3969B] hover:text-white border border-white/10'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {filtered.map((s, idx) => (
            <div
              key={idx}
              className="glass-salon-gold rounded-2xl p-6 flex flex-col justify-between border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all duration-300"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="font-serif-luxury font-bold text-lg sm:text-xl text-white">
                    {s.name}
                  </h3>
                  <span className="font-mono text-base font-extrabold text-[#D4AF37] shrink-0">
                    {s.price}
                  </span>
                </div>

                <p className="text-xs text-[#A3969B] leading-relaxed mb-4">
                  {s.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between font-mono text-xs text-[#A3969B]">
                <div className="flex items-center gap-1.5">
                  <Clock size={13} className="text-[#D4AF37]" />
                  <span>{s.time}</span>
                </div>

                <button
                  onClick={onOpenBookingModal}
                  className="inline-flex items-center gap-1 text-[#F3E5AB] hover:text-white font-bold hover:underline cursor-pointer"
                >
                  <span>Book This Service →</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
