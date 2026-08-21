import React, { useState } from 'react';
import { Sparkles, Scissors, Clock, ArrowRight, ShieldCheck, CheckCircle2, Phone, Star } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

export default function ServicesSection({ onOpenBookingModal, activeCategory = 'All', onCategoryChange }) {
  const [selectedCat, setSelectedCat] = useState('All');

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
    { id: 'Styling', label: 'Styling & Color' },
    { id: 'Beauty', label: 'Facials & Skincare' },
    { id: 'Grooming', label: 'Beard & Grooming' },
  ];

  const servicesData = [
    // HAIR
    {
      id: 'hair-1',
      category: 'Hair',
      name: 'Signature Haircut & Hair Wash',
      image: '/images/ps_hair.jpg',
      desc: 'Precision unisex haircut tailored to your facial structure. Includes refreshing shampoo wash, scalp conditioning, and blow-dry styling.',
      duration: '40 mins',
      tag: 'Most Popular',
      note: 'Available for Men, Women & Kids'
    },
    {
      id: 'hair-2',
      category: 'Hair',
      name: 'Intensive Hair Spa & Scalp Therapy',
      image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=700&q=80',
      desc: 'Deep nourishing hair mask therapy, soothing scalp massage, warm steam treatment, and serum infusion for frizz-free, shiny hair.',
      duration: '60 mins',
      tag: 'Restorative',
      note: 'Repairs dry & damaged hair'
    },
    {
      id: 'hair-3',
      category: 'Hair',
      name: 'Deep Conditioning & Keratin Care',
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=700&q=80',
      desc: 'Smooths cuticles, eliminates daily frizz, and enhances silky hair texture for effortless daily management.',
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
      desc: 'Professional hair color application using ammonia-free, hair-friendly formulations. Wide range of rich, natural shades.',
      duration: '75 mins',
      tag: 'Ammonia-Free',
      note: 'Wide spectrum of shades'
    },
    {
      id: 'style-2',
      category: 'Styling',
      name: 'Dimensional Streaks & Highlights',
      image: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=700&q=80',
      desc: 'Precision section highlighting to add depth, dimension, and modern contrast to your natural hair flow.',
      duration: '120 mins',
      tag: 'Trendy Look',
      note: 'Custom shade blending'
    },
    {
      id: 'style-3',
      category: 'Styling',
      name: 'Blowdry, Ironing & Event Styling',
      image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=700&q=80',
      desc: 'Sleek straight styling, voluminous bouncy curls, or sophisticated event hair styling for special occasions and weddings.',
      duration: '40 mins',
      tag: 'Event Ready',
      note: 'Instant volume & finish'
    },

    // BEAUTY
    {
      id: 'beauty-1',
      category: 'Beauty',
      name: 'Herbal & Fruit Glow Facial',
      image: '/images/ps_beauty.jpg',
      desc: 'Gentle exfoliation, blackhead removal, soothing botanical face massage, and instant glow radiance pack.',
      duration: '60 mins',
      tag: 'Radiant Glow',
      note: 'Suitable for all skin types'
    },
    {
      id: 'beauty-2',
      category: 'Beauty',
      name: 'Deep Cleansing Cleanup & Detan Pack',
      image: 'https://images.unsplash.com/photo-1512290900672-1f02333242f8?auto=format&fit=crop&w=700&q=80',
      desc: 'Purifying pore cleanse, steam hydration, sun-tan reduction mask, and cooling skin toner application.',
      duration: '45 mins',
      tag: 'Tan Removal',
      note: 'Removes tan & daily pollution'
    },
    {
      id: 'beauty-3',
      category: 'Beauty',
      name: 'Manicure & Pedicure Spa Care',
      image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=700&q=80',
      desc: 'Warm herbal soak, nail shaping, cuticle treatment, scrub exfoliation, and relaxing pressure-point massage.',
      duration: '50 mins',
      tag: 'Total Relax',
      note: 'Complete hygiene & nail care'
    },

    // GROOMING
    {
      id: 'groom-1',
      category: 'Grooming',
      name: 'Precision Beard Shaping & Razor Trim',
      image: '/images/ps_chair.jpg',
      desc: 'Clean cheek line detailing, jawline tapering, mustache sculpt, hot towel press, and nourishing beard oil finish.',
      duration: '30 mins',
      tag: 'Sharp Contour',
      note: 'Sharp lines & clean contour'
    },
    {
      id: 'groom-2',
      category: 'Grooming',
      name: 'Face Detan & Head/Neck Massage',
      image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=700&q=80',
      desc: 'Targeted skin detanning mask followed by a calming neck, shoulder, and head stress-relief massage.',
      duration: '35 mins',
      tag: 'Stress Relief',
      note: 'Quick rejuvenation'
    },
    {
      id: 'groom-3',
      category: 'Grooming',
      name: 'All-in-One Complete Grooming Package',
      image: '/images/ps_interior.jpg',
      desc: 'Full package: signature haircut, beard grooming, facial cleanup, hair wash, and soothing head massage.',
      duration: '90 mins',
      tag: 'Best Value',
      note: 'Total grooming package'
    }
  ];

  const filteredServices = currentCategory === 'All'
    ? servicesData
    : servicesData.filter(s => s.category === currentCategory);

  return (
    <section id="services" className="py-20 sm:py-28 relative bg-[#0C0B0C] border-y border-[#D4AF37]/20 overflow-hidden">
      
      {/* Background Accent Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#D4AF37]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="site-container relative z-10">
        
        {/* Header with Reveal */}
        <RevealOnScroll effect="slide-up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 pb-8 border-b border-white/10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-xs font-mono font-bold text-[#F3E5AB] uppercase tracking-widest mb-4">
                <Sparkles size={13} className="text-[#D4AF37]" />
                <span>SERVICES & MENU</span>
              </div>

              <h2 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl text-white tracking-tight leading-tight">
                Our Salon Services. <br />
                <span className="shimmer-gold-text">Crafted With Care.</span>
              </h2>

              <p className="mt-3 text-sm sm:text-base text-[#A3969B] leading-relaxed">
                Explore our full range of hair, beauty, and grooming services. Click on any service to instantly plan your appointment or chat on WhatsApp.
              </p>
            </div>

            <div className="shrink-0 flex flex-wrap items-center gap-3">
              <a
                href="tel:+919440906313"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-black/70 hover:bg-black text-white border border-[#D4AF37]/40 text-xs font-mono font-semibold transition-all hover:border-[#D4AF37]"
              >
                <Phone size={14} className="text-[#D4AF37]" />
                <span>Call: +91 94409 06313</span>
              </a>

              <button
                onClick={() => onOpenBookingModal()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#D4AF37] hover:bg-[#F3E5AB] text-black font-mono font-bold text-xs tracking-wider transition-all hover:scale-105 shadow-lg shadow-[#D4AF37]/25 cursor-pointer"
              >
                <span>BOOK APPOINTMENT</span>
              </button>
            </div>
          </div>
        </RevealOnScroll>

        {/* Category Pills Navigation */}
        <RevealOnScroll effect="fade" delay={100}>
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
        </RevealOnScroll>

        {/* Services Grid with Staggered Slide-Up Effect */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredServices.map((service, index) => (
            <RevealOnScroll
              key={service.id}
              effect="slide-up"
              delay={(index % 3) * 120}
              duration={650}
            >
              <div className="glass-salon-gold rounded-3xl overflow-hidden flex flex-col justify-between border border-[#D4AF37]/25 hover:border-[#D4AF37]/70 group transition-all duration-300 relative shadow-2xl h-full">
                
                {/* Service Image */}
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#181416]">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-[0.88] contrast-[1.05]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141214] via-transparent to-black/40" />

                  {/* Tag Badges */}
                  <div className="absolute top-3.5 left-3.5">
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

                {/* Service Body */}
                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-serif-luxury font-bold text-xl sm:text-2xl text-white group-hover:text-[#F3E5AB] transition-colors leading-snug mb-2.5">
                      {service.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#A3969B] leading-relaxed mb-4">
                      {service.desc}
                    </p>
                  </div>

                  {/* Service Footer CTA */}
                  <div className="pt-4 border-t border-white/10 flex flex-col space-y-3">
                    <div className="text-[11px] font-mono text-[#EBE4D8]/80">
                      {service.note}
                    </div>

                    <button
                      onClick={() => onOpenBookingModal(service.name)}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-white/5 to-white/10 hover:from-[#D4AF37] hover:to-[#F3E5AB] text-white hover:text-black font-mono font-bold text-xs flex items-center justify-center gap-2 border border-white/10 hover:border-[#D4AF37] transition-all cursor-pointer group/btn shadow-md"
                    >
                      <span>Book This Service</span>
                      <ArrowRight size={13} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>

              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Consultation Callout with Reveal */}
        <RevealOnScroll effect="zoom" delay={150}>
          <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#181416] via-[#201A1E] to-[#181416] border border-[#D4AF37]/30 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] shrink-0">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h4 className="font-serif-luxury font-bold text-xl text-white">
                  Personal Consultation Before Every Service
                </h4>
                <p className="text-xs sm:text-sm text-[#A3969B] mt-1 max-w-xl">
                  Have specific styling ideas or sensitive skin? Our stylists discuss your preferences first to ensure you get the exact look and comfort you want.
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <a
                href="https://wa.me/919440906313?text=Hi%20PS%20Unisex%20Salon,%20I%20have%20a%20question%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#1EBE5D] text-black font-mono font-bold text-xs shadow-lg transition-transform hover:scale-105"
              >
                <span>Ask on WhatsApp: +91 94409 06313</span>
              </a>
            </div>
          </div>
        </RevealOnScroll>

      </div>
    </section>
  );
}
