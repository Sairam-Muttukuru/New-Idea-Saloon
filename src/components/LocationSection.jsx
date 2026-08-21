import React from 'react';
import { MapPin, Phone, Navigation, Clock, ExternalLink, Sparkles, MessageCircle, ShieldCheck } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

export default function LocationSection({ onOpenBookingModal }) {
  const address = "Mile Centre, 3rd, Mypadu Rd, Navalak Gardens, Allipuram, Andhra Pradesh 524002, India";
  const plusCode = "F288+8Q Allipuram, Andhra Pradesh";
  const googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=Mile+Centre+Mypadu+Rd+Navalak+Gardens+Allipuram+Andhra+Pradesh+524002";

  return (
    <section id="location" className="py-20 sm:py-28 relative bg-[#080708] border-t border-[#D4AF37]/20 overflow-hidden">
      
      {/* Background Accent */}
      <div className="absolute bottom-0 left-1/3 w-[600px] h-[300px] bg-[#D4AF37]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="site-container relative z-10">
        
        {/* Section Header with Reveal */}
        <RevealOnScroll effect="slide-up">
          <div className="max-w-2xl mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-xs font-mono font-bold text-[#F3E5AB] uppercase tracking-widest mb-4">
              <MapPin size={13} className="text-[#D4AF37]" />
              <span>LOCATION & CONTACT</span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl text-white tracking-tight leading-tight">
              Find Us at <br />
              <span className="shimmer-gold-text">Mile Centre, Allipuram.</span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#A3969B] leading-relaxed">
              Conveniently located on Mypadu Road in Navalak Gardens. Visit us for walk-in services or get in touch below for directions and immediate slot availability.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Location & Contact Information Card (Slide Right) */}
          <div className="lg:col-span-5">
            <RevealOnScroll effect="slide-right" duration={750} className="h-full">
              <div className="glass-salon-gold rounded-3xl p-7 sm:p-9 border border-[#D4AF37]/35 shadow-2xl flex flex-col justify-between space-y-7 h-full">
                <div className="space-y-6">
                  
                  {/* Brand Title */}
                  <div>
                    <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-white">
                      PS UNISEX SALON
                    </h3>
                    <div className="font-mono text-xs text-[#D4AF37] uppercase tracking-widest mt-1">
                      Hair, Beauty & Grooming • Allipuram
                    </div>
                  </div>

                  {/* Physical Address */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-mono text-[#F3E5AB] uppercase tracking-wider font-semibold flex items-center gap-1.5">
                      <MapPin size={14} className="text-[#D4AF37]" />
                      <span>Salon Address</span>
                    </div>
                    <p className="text-sm text-white/90 leading-relaxed pl-5">
                      Mile Centre, 3rd, Mypadu Rd, Navalak Gardens, Allipuram, Andhra Pradesh 524002, India
                    </p>
                    <div className="text-xs font-mono text-[#D4AF37] pl-5">
                      Plus Code: {plusCode}
                    </div>
                  </div>

                  {/* Phone Contact */}
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-mono text-[#F3E5AB] uppercase tracking-wider font-semibold flex items-center gap-1.5">
                      <Phone size={14} className="text-[#D4AF37]" />
                      <span>Direct Phone</span>
                    </div>
                    <div className="pl-5">
                      <a
                        href="tel:+919440906313"
                        className="font-mono font-extrabold text-lg text-white hover:text-[#D4AF37] transition-colors"
                      >
                        +91 94409 06313
                      </a>
                      <div className="text-[11px] text-[#A3969B] mt-0.5">
                        Call anytime for immediate assistance or questions.
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp Contact */}
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-mono text-[#F3E5AB] uppercase tracking-wider font-semibold flex items-center gap-1.5">
                      <MessageCircle size={14} className="text-[#25D366]" />
                      <span>WhatsApp Chat</span>
                    </div>
                    <div className="pl-5">
                      <a
                        href="https://wa.me/919440906313?text=Hi%20PS%20Unisex%20Salon,%20I%20would%20like%20to%20plan%20a%20visit."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono font-bold text-sm text-[#25D366] hover:underline flex items-center gap-1"
                      >
                        <span>Message +91 94409 06313</span>
                        <ExternalLink size={12} />
                      </a>
                      <div className="text-[11px] text-[#A3969B] mt-0.5">
                        Fast response for service inquiries & appointments.
                      </div>
                    </div>
                  </div>

                  {/* Working Hours */}
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-mono text-[#F3E5AB] uppercase tracking-wider font-semibold flex items-center gap-1.5">
                      <Clock size={14} className="text-[#D4AF37]" />
                      <span>Opening Hours</span>
                    </div>
                    <div className="pl-5 text-xs text-[#A3969B] leading-relaxed">
                      Open Daily (Morning to Evening). Appointments and walk-ins both welcome!
                    </div>
                  </div>

                </div>

                {/* Action Buttons */}
                <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-[#D4AF37] hover:bg-[#F3E5AB] text-black font-mono font-bold text-xs transition-all hover:scale-105 shadow-lg shadow-[#D4AF37]/20"
                  >
                    <Navigation size={14} />
                    <span>GET DIRECTIONS</span>
                    <ExternalLink size={12} />
                  </a>

                  <a
                    href="https://wa.me/919440906313?text=Hi%20PS%20Unisex%20Salon,%20can%20you%20share%20your%20exact%20location?"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-[#25D366]/20 hover:bg-[#25D366] text-[#25D366] hover:text-black border border-[#25D366]/40 font-mono text-xs font-bold transition-all hover:scale-105"
                  >
                    <MessageCircle size={14} />
                    <span>WHATSAPP</span>
                  </a>
                </div>

              </div>
            </RevealOnScroll>
          </div>

          {/* Interactive Google Map Visual (Slide Left) */}
          <div className="lg:col-span-7">
            <RevealOnScroll effect="slide-left" delay={150} duration={750} className="h-full">
              <div className="rounded-3xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl relative min-h-[420px] bg-[#121012] flex flex-col h-full">
                
                {/* Embedded Google Map */}
                <iframe
                  title="PS Unisex Salon Location Map"
                  src="https://maps.google.com/maps?q=Mile+Centre,+Mypadu+Rd,+Navalak+Gardens,+Allipuram,+Andhra+Pradesh+524002&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full min-h-[400px] flex-1 filter invert-[0.9] hue-rotate-[180deg] contrast-[1.2] opacity-85 hover:opacity-100 transition-opacity"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                {/* Map Overlay Badge */}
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
                      <span>Open Maps</span>
                      <ExternalLink size={11} />
                    </a>
                  </div>
                </div>

              </div>
            </RevealOnScroll>
          </div>

        </div>

      </div>
    </section>
  );
}
