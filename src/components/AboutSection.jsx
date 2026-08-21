import React from 'react';
import { Sparkles, MapPin, Phone, CheckCircle2, ArrowRight, Scissors, ShieldCheck, Clock } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

export default function AboutSection({ onOpenBookingModal }) {
  return (
    <section id="about" className="py-20 sm:py-28 relative bg-[#0C0B0C] border-t border-[#D4AF37]/20 overflow-hidden">
      
      {/* Glow */}
      <div className="absolute top-1/3 left-0 w-[450px] h-[350px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="site-container relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Salon Image Visual Composition (Slide Right Effect) */}
          <div className="lg:col-span-6 relative">
            <RevealOnScroll effect="slide-right" duration={800}>
              <div className="relative z-10 rounded-3xl overflow-hidden border border-[#D4AF37]/35 shadow-2xl">
                <img
                  src="/images/ps_exterior.jpg"
                  alt="PS Unisex Salon Storefront at Mile Centre Allipuram"
                  className="w-full h-[380px] sm:h-[480px] object-cover filter brightness-[0.88] hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A090A]/95 via-transparent to-transparent" />
                
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="glass-salon rounded-2xl p-4 border border-[#D4AF37]/40 flex items-center justify-between">
                    <div>
                      <div className="font-serif-luxury font-bold text-white text-lg">
                        PS UNISEX SALON
                      </div>
                      <div className="text-xs font-mono text-[#D4AF37]">
                        Mile Centre • Allipuram, AP
                      </div>
                    </div>
                    <div className="px-3 py-1.5 rounded-full bg-[#D4AF37] text-black font-mono font-black text-xs shadow-lg">
                      5.0 ★
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlapping Quick Feature Badge */}
              <div className="hidden sm:flex items-center gap-3 absolute -bottom-6 -right-4 z-20 glass-salon-gold rounded-2xl p-4 border border-[#D4AF37]/50 shadow-2xl">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37] flex items-center justify-center text-black font-bold shrink-0">
                  <Scissors size={20} />
                </div>
                <div>
                  <div className="font-mono text-xs text-white font-bold">Unisex Beauty & Grooming</div>
                  <div className="text-[11px] text-[#D4AF37]">Men, Women & Kids</div>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right Column: About Details (Slide Left Effect) */}
          <div className="lg:col-span-6 space-y-6">
            <RevealOnScroll effect="slide-left" delay={150} duration={800}>
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-xs font-mono font-bold text-[#F3E5AB] uppercase tracking-widest">
                <Sparkles size={13} className="text-[#D4AF37]" />
                <span>ABOUT OUR SALON</span>
              </div>

              <h2 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl text-white tracking-tight leading-[1.05] mt-4">
                YOUR STYLE. <br />
                <span className="shimmer-gold-text">YOUR SPACE.</span>
              </h2>

              <p className="text-sm sm:text-base text-[#EBE4D8]/90 font-light leading-relaxed mt-4">
                Welcome to <strong className="text-white font-medium">PS Unisex Salon</strong>, your friendly neighborhood destination in Allipuram for quality hair styling, skincare facials, and grooming services.
              </p>

              <p className="text-xs sm:text-sm text-[#A3969B] leading-relaxed mt-2">
                Located conveniently at Mile Centre on Mypadu Road, we offer a clean, relaxed, and welcoming environment with experienced stylists who listen to your needs and help you achieve your desired look.
              </p>

              {/* Core Values / Features */}
              <div className="space-y-3.5 pt-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5">
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <h4 className="font-serif-luxury font-bold text-white text-base">
                      Experienced & Attentive Stylists
                    </h4>
                    <p className="text-xs text-[#A3969B]">
                      Personal consultation for every client to give you the perfect haircut, beard style, or facial.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5">
                    <ShieldCheck size={16} />
                  </div>
                  <div>
                    <h4 className="font-serif-luxury font-bold text-white text-base">
                      Strict Hygiene & Cleanliness
                    </h4>
                    <p className="text-xs text-[#A3969B]">
                      Sanitized scissors, clean fresh towels, sterilized grooming tools, and quality skincare products.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5">
                    <Clock size={16} />
                  </div>
                  <div>
                    <h4 className="font-serif-luxury font-bold text-white text-base">
                      Quick Booking & Walk-Ins Welcome
                    </h4>
                    <p className="text-xs text-[#A3969B]">
                      Book your preferred time slot in seconds via WhatsApp or call us before walking in.
                    </p>
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="pt-6 flex flex-wrap items-center gap-3.5">
                <button
                  onClick={onOpenBookingModal}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-black font-mono font-bold text-xs sm:text-sm shadow-xl shadow-[#D4AF37]/25 hover:scale-105 transition-all cursor-pointer"
                >
                  <span>BOOK AN APPOINTMENT</span>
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

            </RevealOnScroll>
          </div>

        </div>

      </div>
    </section>
  );
}
