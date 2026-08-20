import React from 'react';
import { Sparkles, UserCheck, HeartHandshake, MapPin, Smile, Check } from 'lucide-react';

export default function WhyChooseUs({ onOpenBookingModal }) {
  const pillars = [
    {
      icon: UserCheck,
      number: '01',
      title: 'Personalized Experience',
      highlight: 'Every style should feel right for you.',
      description:
        'We believe salon visits should never feel rushed or one-size-fits-all. Every session begins with listening to your preferences and crafting a look tailored to your daily lifestyle.'
    },
    {
      icon: Sparkles,
      number: '02',
      title: 'Modern Grooming & Care',
      highlight: 'A space designed around style and confidence.',
      description:
        'From precision cutting shears to skin-friendly beauty products, we provide a clean, modern, and refreshing environment where you can unwind and leave feeling revitalized.'
    },
    {
      icon: HeartHandshake,
      number: '03',
      title: 'For Every Style (Unisex)',
      highlight: 'A welcoming experience for everyone.',
      description:
        'PS Unisex Salon is thoughtfully designed to welcome men, women, and teens. Whether it is regular maintenance, a bold new transformation, or skin rejuvenation, we are here for you.'
    },
    {
      icon: MapPin,
      number: '04',
      title: 'Convenient Allipuram Location',
      highlight: 'Located at Mile Centre, Navalak Gardens.',
      description:
        'Easily accessible in Allipuram, Andhra Pradesh (Plus code: F288+8Q). Easy parking, clean ambiance, and friendly professional hospitality.'
    }
  ];

  return (
    <section id="why-us" className="py-24 sm:py-32 relative bg-[#090809] overflow-hidden">
      
      {/* Subtle Ambient Lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="site-container relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-xs font-mono font-bold text-[#F3E5AB] uppercase tracking-widest mb-4">
            <Sparkles size={13} className="text-[#D4AF37]" />
            <span>THE PS UNISEX SALON STANDARD</span>
          </div>

          <h2 className="font-serif-luxury text-4xl sm:text-6xl text-white tracking-tight leading-tight">
            More Than a Look. <br />
            <span className="shimmer-gold-text">A New Confidence.</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#A3969B] leading-relaxed max-w-xl">
            We are dedicated to giving every guest in Allipuram and surrounding communities an approachable, high-quality salon experience rooted in genuine care.
          </p>
        </div>

        {/* 4 Pillars Grid with Editorial Depth */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="glass-salon-gold rounded-3xl p-8 sm:p-10 border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#D4AF37]/20 to-transparent border border-[#D4AF37]/40 flex items-center justify-center text-[#F3E5AB] group-hover:scale-110 transition-transform">
                      <Icon size={26} className="text-[#D4AF37]" />
                    </div>
                    <span className="font-mono text-3xl font-extrabold text-white/10 group-hover:text-[#D4AF37]/30 transition-colors">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-white group-hover:text-[#F3E5AB] transition-colors mb-2">
                    {item.title}
                  </h3>

                  <div className="font-mono text-xs text-[#D4AF37] font-semibold tracking-wide mb-4">
                    {item.highlight}
                  </div>

                  <p className="text-xs sm:text-sm text-[#A3969B] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-[#EBE4D8]/70">
                  <Check size={14} className="text-[#D4AF37]" />
                  <span>Quality Assured at Mile Centre</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
