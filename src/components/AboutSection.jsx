import React from 'react';
import { Sparkles, MapPin, Phone, CheckCircle2, ArrowRight } from 'lucide-react';

export default function AboutSection({ onOpenBookingModal }) {
  return (
    <section id="about" className="py-24 sm:py-32 relative bg-[#0C0B0C] border-t border-[#D4AF37]/20 overflow-hidden">
      
      <div className="site-container relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Storytelling Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl">
              <img
                src="/images/ps_hair.jpg"
                alt="Stylist working with client at PS Unisex Salon"
                className="w-full h-[420px] sm:h-[500px] object-cover filter brightness-[0.9] hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A090A]/90 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass-salon rounded-2xl p-4 border border-[#D4AF37]/40 flex items-center justify-between">
                  <div>
                    <div className="font-serif-luxury font-bold text-white text-lg">
                      PS UNISEX SALON
                    </div>
                    <div className="text-[11px] font-mono text-[#D4AF37]">
                      Mile Centre • Allipuram, Andhra Pradesh
                    </div>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-[#D4AF37] text-black font-mono font-black text-xs">
                    5.0 ★
                  </div>
                </div>
              </div>
            </div>

            {/* Overlapping Floating Element */}
            <div className="hidden sm:block absolute -bottom-8 -right-6 z-20 max-w-[260px] glass-salon-gold rounded-2xl p-4 border border-[#D4AF37]/50 shadow-2xl">
              <div className="font-mono text-[10px] uppercase text-[#D4AF37] font-bold mb-1">
                OUR PHILOSOPHY
              </div>
              <div className="font-serif-luxury text-sm text-white italic">
                “Confidence begins the moment you look and feel your absolute best.”
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-xs font-mono font-bold text-[#F3E5AB] uppercase tracking-widest">
              <Sparkles size={13} className="text-[#D4AF37]" />
              <span>ABOUT PS UNISEX SALON</span>
            </div>

            <h2 className="font-serif-luxury text-4xl sm:text-6xl text-white tracking-tight leading-[1.05]">
              YOUR STYLE. <br />
              <span className="shimmer-gold-text">YOUR SPACE.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#EBE4D8]/90 font-light leading-relaxed">
              At <strong className="text-white font-medium">PS Unisex Salon</strong>, we believe personal grooming is more than just a quick routine—it is an experience of personal transformation and self-care.
            </p>

            <p className="text-xs sm:text-sm text-[#A3969B] leading-relaxed">
              Located at <span className="text-white font-medium">Mile Centre, 3rd, Mypadu Rd, Navalak Gardens, Allipuram</span>, we provide a welcoming, clean, and modern unisex environment where men, women, and families can enjoy professional haircuts, creative styling, rejuvenating skin facials, and attentive grooming.
            </p>

            {/* Key Quality Pillars */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif-luxury font-bold text-white text-base">
                    Approachable & Professional
                  </h4>
                  <p className="text-xs text-[#A3969B]">
                    Attentive stylists who listen carefully to what you want.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif-luxury font-bold text-white text-base">
                    Hygiene & Premium Care
                  </h4>
                  <p className="text-xs text-[#A3969B]">
                    Sanitized workstations, clean towels, and gentle skin & hair care products.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif-luxury font-bold text-white text-base">
                    Local & Accessible
                  </h4>
                  <p className="text-xs text-[#A3969B]">
                    Conveniently situated in Allipuram, serving Nellore and surrounding neighborhoods.
                  </p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenBookingModal}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-black font-mono font-bold text-xs sm:text-sm shadow-xl shadow-[#D4AF37]/25 hover:scale-105 transition-all cursor-pointer"
              >
                <span>PLAN YOUR VISIT</span>
                <ArrowRight size={15} />
              </button>

              <a
                href="tel:+919440906313"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/15 font-mono text-xs sm:text-sm font-semibold transition-colors"
              >
                <Phone size={14} className="text-[#D4AF37]" />
                <span>+91 94409 06313</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
