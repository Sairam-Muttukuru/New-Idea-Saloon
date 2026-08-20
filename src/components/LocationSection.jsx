import React from 'react';
import { MapPin, Phone, Navigation, Clock, ExternalLink, Sparkles, ShieldCheck } from 'lucide-react';

export default function LocationSection({ onOpenBookingModal }) {
  const address = "Mile Centre, 3rd, Mypadu Rd, Navalak Gardens, Allipuram, Andhra Pradesh 524002, India";
  const plusCode = "F288+8Q Allipuram, Andhra Pradesh";
  const googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=Mile+Centre+Mypadu+Rd+Navalak+Gardens+Allipuram+Andhra+Pradesh+524002";

  return (
    <section id="location" className="py-24 sm:py-32 relative bg-[#080708] border-t border-[#D4AF37]/20 overflow-hidden">
      
      <div className="site-container relative z-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-xs font-mono font-bold text-[#F3E5AB] uppercase tracking-widest mb-4">
            <MapPin size={13} className="text-[#D4AF37]" />
            <span>FIND PS UNISEX SALON</span>
          </div>

          <h2 className="font-serif-luxury text-4xl sm:text-6xl text-white tracking-tight leading-tight">
            Visit Us in <br />
            <span className="shimmer-gold-text">Allipuram, AP.</span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#A3969B] leading-relaxed">
            Conveniently situated at Mile Centre on Mypadu Road in Navalak Gardens. Reach out directly for directions or to confirm current availability.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Location Information Card (5 cols) */}
          <div className="lg:col-span-5 glass-salon-gold rounded-3xl p-8 sm:p-10 border border-[#D4AF37]/35 shadow-2xl flex flex-col justify-between space-y-8">
            
            <div className="space-y-6">
              
              {/* Brand Title */}
              <div>
                <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-white">
                  PS UNISEX SALON
                </h3>
                <div className="font-mono text-xs text-[#D4AF37] uppercase tracking-widest mt-1">
                  Unisex Salon & Beauty Parlour
                </div>
              </div>

              {/* Physical Address */}
              <div className="space-y-2">
                <div className="text-[11px] font-mono text-[#F3E5AB] uppercase tracking-wider font-semibold flex items-center gap-1.5">
                  <MapPin size={14} className="text-[#D4AF37]" />
                  <span>Physical Address</span>
                </div>
                <p className="text-sm text-white/90 leading-relaxed pl-5">
                  Mile Centre, 3rd, Mypadu Rd, Navalak Gardens, Allipuram, Andhra Pradesh 524002, India
                </p>
              </div>

              {/* Plus Code */}
              <div className="space-y-1 pl-5">
                <div className="text-[10px] font-mono text-[#A3969B] uppercase tracking-wider">
                  Google Maps Plus Code:
                </div>
                <div className="text-xs font-mono font-bold text-[#D4AF37]">
                  {plusCode}
                </div>
              </div>

              {/* Phone & Direct Contact */}
              <div className="space-y-2">
                <div className="text-[11px] font-mono text-[#F3E5AB] uppercase tracking-wider font-semibold flex items-center gap-1.5">
                  <Phone size={14} className="text-[#D4AF37]" />
                  <span>Direct Salon Phone</span>
                </div>
                <div className="pl-5">
                  <a
                    href="tel:+919440906313"
                    className="font-mono font-extrabold text-lg text-white hover:text-[#D4AF37] transition-colors"
                  >
                    +91 94409 06313
                  </a>
                  <div className="text-[11px] text-[#A3969B] mt-0.5">
                    Call anytime to confirm timings or schedule an appointment.
                  </div>
                </div>
              </div>

              {/* Working Hours Approach */}
              <div className="space-y-2">
                <div className="text-[11px] font-mono text-[#F3E5AB] uppercase tracking-wider font-semibold flex items-center gap-1.5">
                  <Clock size={14} className="text-[#D4AF37]" />
                  <span>Timings & Scheduling</span>
                </div>
                <div className="pl-5 text-xs text-[#A3969B] leading-relaxed">
                  Flexible scheduling. Please call or message on WhatsApp prior to visiting to confirm immediate availability.
                </div>
              </div>

            </div>

            {/* Direction Action Buttons */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-[#D4AF37] hover:bg-[#F3E5AB] text-black font-mono font-bold text-xs transition-all hover:scale-105 shadow-lg shadow-[#D4AF37]/20"
              >
                <Navigation size={15} />
                <span>GET DIRECTIONS</span>
                <ExternalLink size={13} />
              </a>

              <a
                href="tel:+919440906313"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-black/60 hover:bg-black text-white border border-white/15 font-mono text-xs font-semibold hover:border-[#D4AF37] transition-colors"
              >
                <Phone size={14} className="text-[#D4AF37]" />
                <span>CALL NOW</span>
              </a>
            </div>

          </div>

          {/* Interactive Map Visual (7 cols) */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl relative min-h-[420px] bg-[#121012] flex flex-col">
            
            {/* Embedded Responsive Google Map Centered on Allipuram */}
            <iframe
              title="PS Unisex Salon Location Map"
              src="https://maps.google.com/maps?q=Mile+Centre,+Mypadu+Rd,+Navalak+Gardens,+Allipuram,+Andhra+Pradesh+524002&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full min-h-[400px] flex-1 filter invert-[0.9] hue-rotate-[180deg] contrast-[1.2] opacity-80 hover:opacity-100 transition-opacity"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Overlay Map Badge */}
            <div className="absolute bottom-5 left-5 right-5 pointer-events-none">
              <div className="glass-salon rounded-2xl p-4 border border-[#D4AF37]/40 flex items-center justify-between pointer-events-auto">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#D4AF37] flex items-center justify-center text-black font-bold">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="font-serif-luxury font-bold text-white text-sm sm:text-base">
                      Mile Centre, Mypadu Rd
                    </div>
                    <div className="text-[10px] font-mono text-[#D4AF37]">
                      Navalak Gardens, Allipuram 524002
                    </div>
                  </div>
                </div>

                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-[#D4AF37] text-white hover:text-black font-mono font-bold text-[11px] border border-white/15 transition-colors inline-flex items-center gap-1"
                >
                  <span>Open Map</span>
                  <ExternalLink size={11} />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
