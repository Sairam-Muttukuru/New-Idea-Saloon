import React from 'react';
import { Phone, Navigation, MessageCircle, Calendar, Sparkles, ArrowRight } from 'lucide-react';

export default function ConversionCTA({ onOpenBookingModal }) {
  return (
    <section className="py-24 sm:py-32 relative bg-gradient-to-b from-[#0C0B0C] to-[#080708] border-t border-[#D4AF37]/25 overflow-hidden">
      
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-[#D4AF37]/10 via-[#F3E5AB]/5 to-[#D4AF37]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="site-container relative z-10">
        
        <div className="max-w-4xl mx-auto glass-salon-gold rounded-3xl p-8 sm:p-14 border border-[#D4AF37]/45 shadow-2xl text-center space-y-8 relative overflow-hidden">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-xs font-mono font-bold text-[#F3E5AB] uppercase tracking-widest">
            <Sparkles size={13} className="text-[#D4AF37]" />
            <span>LOOK GOOD. FEEL CONFIDENT.</span>
          </div>

          <h2 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl text-white tracking-tight leading-[1.02]">
            READY FOR A <br />
            <span className="shimmer-gold-text">FRESH LOOK?</span>
          </h2>

          <p className="text-sm sm:text-lg text-[#EBE4D8]/90 max-w-xl mx-auto font-light leading-relaxed">
            Connect with <strong className="text-white font-medium">PS Unisex Salon</strong> today and plan your next visit. We look forward to welcoming you at Mile Centre, Allipuram.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            
            {/* Primary Call CTA */}
            <a
              href="tel:+919440906313"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] hover:from-[#F3E5AB] hover:to-[#D4AF37] text-black font-extrabold text-sm font-mono shadow-xl shadow-[#D4AF37]/35 transition-all hover:scale-105"
            >
              <Phone size={18} />
              <span>CALL: +91 94409 06313</span>
            </a>

            {/* Book Modal CTA */}
            <button
              onClick={() => onOpenBookingModal()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-black/80 hover:bg-black text-white border border-[#D4AF37]/40 font-mono font-bold text-sm shadow-lg hover:border-[#D4AF37] transition-all hover:scale-105 cursor-pointer"
            >
              <Calendar size={17} className="text-[#D4AF37]" />
              <span>PLAN APPOINTMENT</span>
            </button>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/919440906313?text=Hi%20PS%20Unisex%20Salon,%20I%20would%20like%20to%20plan%20a%20visit."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-[#25D366]/20 hover:bg-[#25D366] text-[#25D366] hover:text-black border border-[#25D366]/40 font-mono font-bold text-sm shadow-lg transition-all hover:scale-105"
            >
              <MessageCircle size={18} />
              <span>WhatsApp</span>
            </a>

          </div>

          <div className="pt-4 flex items-center justify-center gap-2 text-xs font-mono text-[#A3969B]">
            <span>Mile Centre, 3rd, Mypadu Rd, Navalak Gardens, Allipuram</span>
          </div>

        </div>

      </div>
    </section>
  );
}
