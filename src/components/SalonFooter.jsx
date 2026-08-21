import React from 'react';
import { Phone, MapPin, Clock, ArrowUp, MessageCircle, Star } from 'lucide-react';

export default function SalonFooter({ onOpenBookingModal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#060506] text-[#A3969B] pt-16 pb-20 border-t border-[#D4AF37]/20 overflow-hidden font-sans">
      
      {/* Laser Champagne Glow Bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent shadow-[0_0_25px_#D4AF37]" />

      <div className="site-container relative z-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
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
                  HAIR, BEAUTY & GROOMING
                </span>
              </div>
            </div>

            <p className="text-xs text-[#A3969B] leading-relaxed max-w-sm">
              A clean, modern unisex salon in Allipuram offering haircuts, hair spa, skin facials, beard styling, and personalized grooming.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => onOpenBookingModal()}
                className="px-4 py-2 rounded-full bg-[#D4AF37] hover:bg-[#F3E5AB] text-black font-mono font-bold text-xs shadow-lg shadow-[#D4AF37]/25 transition-transform hover:scale-105 cursor-pointer"
              >
                Book Visit
              </button>

              <a
                href="https://wa.me/919440906313?text=Hi%20PS%20Unisex%20Salon,%20I%20would%20like%20to%20plan%20a%20visit."
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-full bg-[#25D366]/20 hover:bg-[#25D366] text-[#25D366] hover:text-black border border-[#25D366]/40 font-mono font-bold text-xs transition-colors inline-flex items-center gap-1.5"
              >
                <MessageCircle size={14} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              <span>Quick Links</span>
            </h4>
            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <a href="#home" className="hover:text-white transition-colors">Home Carousel</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">About Our Salon</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">Services & Pricing</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">Customer Reviews</a>
              </li>
              <li>
                <a href="#location" className="hover:text-white transition-colors">Location & Contact</a>
              </li>
            </ul>
          </div>

          {/* Location & Contact Details */}
          <div>
            <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F3E5AB]" />
              <span>Contact & Location</span>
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
                <span>Open Daily • Walk-ins & Bookings</span>
              </div>
            </div>
          </div>

          {/* Rating & Trust Card */}
          <div>
            <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              <span>Customer Rating</span>
            </h4>
            <div className="p-5 rounded-2xl bg-[#141113] border border-[#D4AF37]/25 space-y-2">
              <div className="flex items-center gap-1 text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} className="fill-[#D4AF37] stroke-[#D4AF37]" />
                ))}
              </div>
              <div className="font-serif-luxury text-base font-bold text-white">
                5.0 / 5.0 Rating
              </div>
              <div className="text-[11px] font-mono text-[#A3969B]">
                Trusted by customers across Allipuram & Nellore
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="text-[#A3969B]">
            © {new Date().getFullYear()} <strong className="text-white font-semibold">PS UNISEX SALON</strong>. Mile Centre, Allipuram.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-[#A3969B] hover:text-[#F3E5AB] transition-colors cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={14} />
          </button>
        </div>

      </div>
    </footer>
  );
}
