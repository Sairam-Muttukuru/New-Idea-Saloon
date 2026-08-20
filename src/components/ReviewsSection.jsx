import React from 'react';
import { Star, ShieldCheck, Sparkles, MessageSquare, ThumbsUp, Heart } from 'lucide-react';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-24 sm:py-32 relative bg-[#0C0B0C] border-t border-[#D4AF37]/20 overflow-hidden">
      
      <div className="site-container relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-xs font-mono font-bold text-[#F3E5AB] uppercase tracking-widest mb-4">
            <Sparkles size={13} className="text-[#D4AF37]" />
            <span>CLIENT EXPERIENCE & TRUST</span>
          </div>

          <h2 className="font-serif-luxury text-4xl sm:text-6xl text-white tracking-tight leading-tight">
            5.0 ★ <br />
            <span className="shimmer-gold-text">Customer Rating.</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#A3969B] leading-relaxed">
            Authentic customer satisfaction. Every review reflects our dedication to personal styling, clean standards, and warm hospitality.
          </p>
        </div>

        {/* Rating Trust Card */}
        <div className="max-w-3xl mx-auto glass-salon-gold rounded-3xl p-8 sm:p-12 border border-[#D4AF37]/35 shadow-2xl text-center space-y-6">
          
          <div className="flex items-center justify-center gap-2 text-2xl text-[#D4AF37]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={28} className="fill-[#D4AF37] stroke-[#D4AF37]" />
            ))}
          </div>

          <div className="space-y-2">
            <div className="font-serif-luxury text-4xl sm:text-5xl font-extrabold text-white">
              5.0 / 5.0 Rating
            </div>
            <div className="font-mono text-xs sm:text-sm text-[#F3E5AB] uppercase tracking-wider font-semibold">
              Based on available customer reviews for PS Unisex Salon
            </div>
          </div>

          <div className="h-[1px] w-24 bg-[#D4AF37]/40 mx-auto" />

          <p className="text-xs sm:text-sm text-[#A3969B] max-w-xl mx-auto leading-relaxed">
            We value genuine client relationships. When you visit PS Unisex Salon at Mile Centre, Allipuram, our priority is ensuring you leave looking your absolute best and feeling confident.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-white/80">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 border border-white/10">
              <ShieldCheck size={14} className="text-[#D4AF37]" />
              <span>100% Authentic Rating</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 border border-white/10">
              <ThumbsUp size={14} className="text-[#D4AF37]" />
              <span>Verified Local Business</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 border border-white/10">
              <Heart size={14} className="text-[#D4AF37]" />
              <span>Dedicated Care</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
