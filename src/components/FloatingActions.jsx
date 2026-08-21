import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      
      {/* Direct Call Button */}
      <a
        href="tel:+919440906313"
        className="w-12 h-12 rounded-full bg-black/90 hover:bg-black text-[#D4AF37] border border-[#D4AF37]/50 hover:border-[#D4AF37] shadow-2xl flex items-center justify-center transition-transform hover:scale-110"
        title="Call PS Unisex Salon (+91 94409 06313)"
        aria-label="Call PS Unisex Salon"
      >
        <Phone size={20} />
      </a>

      {/* Floating WhatsApp Action with Pulsing Glow */}
      <a
        href="https://wa.me/919440906313?text=Hi%20PS%20Unisex%20Salon,%20I%20am%20exploring%20your%20services%20and%20would%20like%20to%20plan%20a%20visit."
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-black shadow-[0_0_25px_rgba(37,211,102,0.45)] hover:shadow-[0_0_35px_rgba(37,211,102,0.75)] transition-all hover:scale-110"
        aria-label="Chat on WhatsApp with PS Salon"
      >
        <MessageCircle size={28} className="fill-black" />
        
        {/* Pulsing ring */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-35 animate-ping pointer-events-none" />

        {/* Hover Tooltip */}
        <div className="absolute right-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/90 backdrop-blur-md text-white text-xs font-mono px-3.5 py-1.5 rounded-xl border border-[#25D366]/40 whitespace-nowrap pointer-events-none shadow-2xl">
          <span className="text-[#25D366] font-bold">WhatsApp Us</span> • Fast Reply
        </div>
      </a>

    </div>
  );
}
