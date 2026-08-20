import React from 'react';
import { Phone, MapPin, Clock, ArrowUp, Sparkles, Star } from 'lucide-react';

export default function SalonFooter({ onOpenBookingModal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#060506] text-[#A3969B] pt-20 pb-24 border-t border-[#D4AF37]/20 overflow-hidden font-sans">
      
      {/* Laser Champagne Glow Bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent shadow-[0_0_25px_#D4AF37]" />

      <div className="site-container relative z-10">
        
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-white/10">
          
          {/* Brand Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#D4AF37] via-[#F3E5AB] to-[#C5A059] flex items-center justify-center font-serif-luxury font-bold text-xl text-black shadow-lg shadow-[#D4AF37]/25">
                PS
              </div>
              <div>
                <span className="font-serif-luxury font-bold text-xl text-white tracking-wider block">
                  PS UNISEX SALON
                </span>
                <span className="font-mono text-[9px] text-[#D4AF37] tracking-widest uppercase">
                  BEAUTY & GROOMING • ALLIPURAM
                </span>
              </div>
            </div>

            <p className="text-xs text-[#A3969B] leading-relaxed max-w-sm">
              A modern, approachable unisex salon where customers can come for personalized hair styling, beauty therapies, and personal grooming.
            </p>

            <div className="pt-2">
              <button
                onClick={() => onOpenBookingModal()}
                className="px-5 py-2.5 rounded-full bg-[#D4AF37] hover:bg-[#F3E5AB] text-black font-mono font-bold text-xs shadow-lg shadow-[#D4AF37]/25 transition-transform hover:scale-105 cursor-pointer"
              >
                Plan Your Visit
              </button>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              <span>Explore Salon</span>
            </h4>
            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <a href="#entrance" className="hover:text-white transition-colors">3D Walk-In Experience</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">Hair & Styling Menu</a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">Why Choose PS Salon</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">About Our Space</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">Visual Gallery</a>
              </li>
              <li>
                <a href="#location" className="hover:text-white transition-colors">Find Our Address</a>
              </li>
            </ul>
          </div>

          {/* Location & Contact */}
          <div>
            <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F3E5AB]" />
              <span>Salon Location</span>
            </h4>
            <div className="space-y-3 text-xs font-mono">
              <div className="flex items-start gap-2.5">
                <MapPin size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Mile Centre, 3rd, Mypadu Rd, Navalak Gardens, Allipuram, AP 524002
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={15} className="text-[#D4AF37] shrink-0" />
                <a href="tel:+919440906313" className="hover:text-white text-white font-bold transition-colors">
                  +91 94409 06313
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <span>Call ahead to confirm immediate slot</span>
              </div>
            </div>
          </div>

          {/* Trust Proof */}
          <div>
            <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              <span>Verified Rating</span>
            </h4>
            <div className="p-5 rounded-3xl bg-[#141113] border border-[#D4AF37]/25 space-y-2">
              <div className="flex items-center gap-1 text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} className="fill-[#D4AF37] stroke-[#D4AF37]" />
                ))}
              </div>
              <div className="font-serif-luxury text-base font-bold text-white">
                5.0 / 5.0 Rating
              </div>
              <div className="text-[10px] font-mono text-[#A3969B]">
                Based on authentic customer reviews
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="text-[#A3969B]">
            © {new Date().getFullYear()} <strong className="text-white font-semibold">PS UNISEX SALON</strong>. All rights reserved. Mile Centre, Allipuram.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-[#A3969B] hover:text-[#F3E5AB] transition-colors cursor-pointer"
          >
            <span>RETURN TO ENTRANCE</span>
            <ArrowUp size={14} />
          </button>
        </div>

      </div>
    </footer>
  );
}
