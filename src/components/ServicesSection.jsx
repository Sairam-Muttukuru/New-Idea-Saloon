import React, { useState } from 'react';
import { Sparkles, Scissors, Clock, ArrowRight, ShieldCheck, CheckCircle2, Phone, Star } from 'lucide-react';

export default function ServicesSection({ onOpenBookingModal, activeCategory = 'All', onCategoryChange }) {
  const [selectedCat, setSelectedCat] = useState('All');

  // Synchronize internal state with parent state if provided
  const currentCategory = onCategoryChange ? activeCategory : selectedCat;
  const setCategory = (cat) => {
    if (onCategoryChange) {
      onCategoryChange(cat);
    } else {
      setSelectedCat(cat);
    }
  };

  const categories = [
    { id: 'All', label: 'All Services' },
    { id: 'Hair', label: 'Hair Care & Cuts' },
    { id: 'Styling', label: 'Hair Styling & Color' },
    { id: 'Beauty', label: 'Beauty & Skincare' },
    { id: 'Grooming', label: 'Personal Grooming' },
  ];

  const servicesData = [
    // HAIR
    {
      id: 'hair-1',
      category: 'Hair',
      name: 'Signature Haircut & Wash',
      image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=700&q=80',
      desc: 'Tailored haircut designed to match your face profile, includes refreshing hair wash, conditioning, and final styling.',
      duration: '45 mins',
      tag: 'Popular Unisex',
      note: 'Available for Men & Women'
    },
    {
      id: 'hair-2',
      category: 'Hair',
      name: 'Intensive Hair Spa & Scalp Therapy',
      image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=700&q=80',
      desc: 'Deep nourishing hair mask therapy, soothing scalp massage, steam treatment, and serum infusion for frizz control and shine.',
      duration: '60 mins',
      tag: 'Revitalizing',
      note: 'Restores Dull & Damaged Hair'
    },
    {
      id: 'hair-3',
      category: 'Hair',
      name: 'Deep Conditioning & Keratin Care',
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=700&q=80',
      desc: 'Smoothes hair cuticles, eliminates frizz, and enhances silky hair texture for effortless daily management.',
      duration: '90 mins',
      tag: 'Silky Texture',
      note: 'Long-lasting frizz control'
    },

    // STYLING
    {
      id: 'style-1',
      category: 'Styling',
      name: 'Custom Hair Coloring & Root Touchup',
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=700&q=80',
      desc: 'Professional hair color application with ammonia-free formulations, vibrant tone selection, and conditioning glaze.',
      duration: '75 mins',
      tag: 'Vibrant Colors',
      note: 'Wide spectrum of shades'
    },
    {
      id: 'style-2',
      category: 'Styling',
      name: 'Dimensional Streaks & Global Highlights',
      image: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=700&q=80',
      desc: 'Precision section highlighting to add depth, dimension, and modern contrast to your natural hair flow.',
      duration: '120 mins',
      tag: 'Trending',
      note: 'Custom shade blending'
    },
    {
      id: 'style-3',
      category: 'Styling',
      name: 'Blowdry, Ironing & Event Hair Styling',
      image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=700&q=80',
      desc: 'Sleek straight styling, voluminous bouncy curls, or sophisticated event hair styling for special occasions.',
      duration: '40 mins',
      tag: 'Event Ready',
      note: 'Instant volume & finish'
    },

    // BEAUTY
    {
      id: 'beauty-1',
      category: 'Beauty',
      name: 'Herbal & Fruit Glow Facial',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=700&q=80',
      desc: 'Gentle exfoliation, blackhead removal, soothing botanical face massage, and instant glow radiance pack.',
      duration: '60 mins',
      tag: 'Skin Glow',
      note: 'Suitable for all skin types'
    },
    {
      id: 'beauty-2',
      category: 'Beauty',
      name: 'Deep Cleansing Cleanup & Detan Pack',
      image: 'https://images.unsplash.com/photo-1512290900672-1f02333242f8?auto=format&fit=crop&w=700&q=80',
      desc: 'Purifying pore cleanse, steam hydration, sun-tan reduction mask, and cooling skin toner application.',
      duration: '45 mins',
      tag: 'Instant Refresh',
      note: 'Removes tan & daily pollution'
    },
    {
      id: 'beauty-3',
      category: 'Beauty',
      name: 'Hand & Foot Care Therapy (Manicure / Pedicure)',
      image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=700&q=80',
      desc: 'Warm soak, nail shaping, cuticle care, scrub exfoliation, and relaxing pressure-point massage.',
      duration: '50 mins',
      tag: 'Relaxation',
      note: 'Complete hygiene & relaxation'
    },

    // GROOMING
    {
      id: 'groom-1',
      category: 'Grooming',
      name: 'Precision Beard Shaping & Razor Trim',
      image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=700&q=80',
      desc: 'Clean cheek line detailing, jawline tapering, mustache sculpt, hot towel press, and nourishing beard oil finish.',
      duration: '30 mins',
      tag: 'Gentlemen',
      note: 'Sharp lines & clean contour'
    },
    {
      id: 'groom-2',
      category: 'Grooming',
      name: 'Face D-Tan & Refreshing Massage',
      image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=700&q=80',
      desc: 'Targeted skin detanning mask followed by a calming neck and shoulder stress-relief massage.',
      duration: '35 mins',
      tag: 'Stress Relief',
      note: 'Quick rejuvenation'
    },
    {
      id: 'groom-3',
      category: 'Grooming',
      name: 'Complete Grooming Package',
      image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=700&q=80',
      desc: 'Full service combination including signature haircut, beard grooming, facial cleanup, and hair wash.',
      duration: '90 mins',
      tag: 'Full Transformation',
      note: 'All-in-one grooming package'
    }
  ];

  const filteredServices = currentCategory === 'All'
    ? servicesData
    : servicesData.filter(s => s.category === currentCategory);

  const getCategoryHeroMessage = () => {
    switch (currentCategory) {
      case 'Hair':
        return {
          title: 'HAIR.',
          subtitle: 'A fresh cut and healthy hair can change everything.'
        };
      case 'Styling':
        return {
          title: 'STYLING.',
          subtitle: 'Express your unique personality with color, volume, and texture.'
        };
      case 'Beauty':
        return {
          title: 'BEAUTY.',
          subtitle: 'Rejuvenate your skin with nourishing facials and gentle care.'
        };
      case 'Grooming':
        return {
          title: 'GROOMING.',
          subtitle: 'Sharp, clean, and confident grooming for daily readiness.'
        };
      default:
        return {
          title: 'SERVICES.',
          subtitle: 'Thoughtful personal grooming and styling tailored for you.'
        };
    }
  };

  const heroMessage = getCategoryHeroMessage();

  return (
    <section id="services" className="py-24 sm:py-32 relative bg-[#0C0B0C] border-y border-[#D4AF37]/20 overflow-hidden">
      
      {/* Background Accent Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#D4AF37]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="site-container relative z-10">
        
        {/* Section Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 pb-8 border-b border-white/10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-xs font-mono font-bold text-[#F3E5AB] uppercase tracking-widest mb-4">
              <Sparkles size={13} className="text-[#D4AF37]" />
              <span>THE PS SALON MENU</span>
            </div>

            <h2 className="font-serif-luxury text-4xl sm:text-6xl text-white tracking-tight leading-tight">
              {heroMessage.title} <br />
              <span className="shimmer-gold-text">Crafted With Care.</span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#A3969B] leading-relaxed">
              {heroMessage.subtitle} Select any service to book your visit or call us directly to discuss custom requirements.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <a
              href="tel:+919440906313"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-black/70 hover:bg-black text-white border border-[#D4AF37]/40 text-xs font-mono font-semibold transition-all hover:border-[#D4AF37]"
            >
              <Phone size={14} className="text-[#D4AF37]" />
              <span>Call +91 94409 06313</span>
            </a>

            <button
              onClick={() => onOpenBookingModal()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#D4AF37] hover:bg-[#F3E5AB] text-black font-mono font-bold text-xs tracking-wider transition-all hover:scale-105 shadow-lg shadow-[#D4AF37]/25 cursor-pointer"
            >
              <span>BOOK APPOINTMENT</span>
            </button>
          </div>
        </div>

        {/* Category Pills Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer whitespace-nowrap ${
                currentCategory === cat.id
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-black shadow-lg shadow-[#D4AF37]/30 scale-105'
                  : 'bg-[#181517] text-[#A3969B] hover:text-white border border-white/10 hover:border-white/25'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Visual Cards Grid with Rich Photography */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="glass-salon-gold rounded-3xl overflow-hidden flex flex-col justify-between border border-[#D4AF37]/25 hover:border-[#D4AF37]/70 group transition-all duration-300 relative shadow-2xl"
            >
              {/* Service Image Header with Zoom & Vignette */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#181416]">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-[0.88] contrast-[1.05]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141214] via-transparent to-black/40" />

                {/* Floating Tags on Image */}
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-black bg-[#D4AF37] font-extrabold px-2.5 py-1 rounded-full shadow-lg">
                    {service.category}
                  </span>
                </div>

                <div className="absolute top-3.5 right-3.5">
                  <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-[10px] font-mono text-[#F3E5AB] font-semibold">
                    {service.tag}
                  </span>
                </div>

                <div className="absolute bottom-3 right-3 flex items-center gap-1 text-[11px] font-mono text-white/90 bg-black/70 px-2.5 py-1 rounded-lg backdrop-blur-md border border-white/10">
                  <Clock size={12} className="text-[#D4AF37]" />
                  <span>{service.duration}</span>
                </div>
              </div>

              {/* Service Body Content */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-serif-luxury font-bold text-xl sm:text-2xl text-white group-hover:text-[#F3E5AB] transition-colors leading-snug mb-2.5">
                    {service.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#A3969B] leading-relaxed mb-4">
                    {service.desc}
                  </p>
                </div>

                {/* Service Footer Actions */}
                <div className="pt-4 border-t border-white/10 flex flex-col space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-[#A3969B]">
                    <span className="text-[11px] text-[#EBE4D8]/80">{service.note}</span>
                  </div>

                  <button
                    onClick={() => onOpenBookingModal(service.name)}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-white/5 to-white/10 hover:from-[#D4AF37] hover:to-[#F3E5AB] text-white hover:text-black font-mono font-bold text-xs flex items-center justify-center gap-2 border border-white/10 hover:border-[#D4AF37] transition-all cursor-pointer group/btn shadow-md"
                  >
                    <span>Select & Plan Visit</span>
                    <ArrowRight size={13} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Personalized Consultation Promise Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#181416] via-[#201A1E] to-[#181416] border border-[#D4AF37]/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] shrink-0">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="font-serif-luxury font-bold text-xl text-white">
                Personalized Consultation With Every Visit
              </h4>
              <p className="text-xs sm:text-sm text-[#A3969B] mt-1 max-w-xl">
                Not sure which service suits you best? Our stylists at PS Unisex Salon will take time to discuss your goals, hair type, and styling preferences before getting started.
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <a
              href="tel:+919440906313"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#D4AF37] hover:bg-[#F3E5AB] text-black font-mono font-bold text-xs shadow-lg transition-transform hover:scale-105"
            >
              <Phone size={14} />
              <span>Call For Advice: +91 94409 06313</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
