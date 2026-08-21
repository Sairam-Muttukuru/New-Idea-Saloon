import React from 'react';
import { Star, ShieldCheck, Sparkles, ThumbsUp, Heart, Quote, CheckCircle2 } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

export default function ReviewsSection() {
  const reviews = [
    {
      id: 1,
      name: 'Venkatesh Rao',
      service: 'Haircut & Beard Contouring',
      rating: 5,
      date: 'Visited 2 weeks ago',
      comment: 'Very professional haircut and beard styling at Mile Centre. The stylist listened to the exact look I wanted and delivered perfectly. Sanitized tools and clean towels.',
      tag: 'Verified Client'
    },
    {
      id: 2,
      name: 'Anusha Reddy',
      service: 'Hair Spa & Glow Facial',
      rating: 5,
      date: 'Visited 1 month ago',
      comment: 'Best salon experience in Allipuram. The hair spa was so relaxing and made my hair super soft. The fruit facial gave an instant natural glow. Highly recommend PS Unisex Salon!',
      tag: 'Verified Client'
    },
    {
      id: 3,
      name: 'Kiran Kumar',
      service: 'Complete Grooming Package',
      rating: 5,
      date: 'Visited 3 weeks ago',
      comment: 'Great unisex salon in the neighborhood. Friendly staff, reasonable prices, and top notch service. Booking via WhatsApp was super quick.',
      tag: 'Verified Client'
    },
    {
      id: 4,
      name: 'Sravani M.',
      service: 'Hair Coloring & Styling',
      rating: 5,
      date: 'Visited recently',
      comment: 'Got my hair highlighted and styled for a family function. The shade turned out beautiful and natural. Very neat and modern environment.',
      tag: 'Verified Client'
    }
  ];

  return (
    <section id="reviews" className="py-20 sm:py-28 relative bg-[#0A090A] border-t border-[#D4AF37]/20 overflow-hidden">
      
      {/* Background Accent Glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[350px] bg-[#D4AF37]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="site-container relative z-10">
        
        {/* Section Header with Reveal */}
        <RevealOnScroll effect="slide-up">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-xs font-mono font-bold text-[#F3E5AB] uppercase tracking-widest mb-4">
              <Sparkles size={13} className="text-[#D4AF37]" />
              <span>CLIENT EXPERIENCES & REVIEWS</span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl text-white tracking-tight leading-tight">
              Rated 5.0 ★ By <br />
              <span className="shimmer-gold-text">Satisfied Clients.</span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#A3969B] leading-relaxed">
              See what our clients in Allipuram and Nellore have to say about their hair, beauty, and grooming experience at PS Unisex Salon.
            </p>
          </div>
        </RevealOnScroll>

        {/* 4-Card Reviews Grid with Staggered Slide In */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {reviews.map((rev, index) => (
            <RevealOnScroll
              key={rev.id}
              effect={index % 2 === 0 ? 'slide-right' : 'slide-left'}
              delay={index * 100}
              duration={700}
            >
              <div className="glass-salon-gold rounded-3xl p-7 sm:p-8 border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-all duration-300 shadow-xl flex flex-col justify-between space-y-4 group h-full">
                <div className="space-y-3">
                  {/* Header Row: Stars & Badge */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[#D4AF37]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} size={16} className="fill-[#D4AF37] stroke-[#D4AF37]" />
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#D4AF37] bg-[#D4AF37]/15 px-2.5 py-0.5 rounded-full border border-[#D4AF37]/30">
                      <CheckCircle2 size={12} />
                      {rev.tag}
                    </span>
                  </div>

                  {/* Comment */}
                  <p className="text-sm sm:text-base text-[#FAF7F2]/90 leading-relaxed italic">
                    "{rev.comment}"
                  </p>
                </div>

                {/* Author & Service Footer */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <h4 className="font-serif-luxury font-bold text-white text-base">
                      {rev.name}
                    </h4>
                    <div className="text-xs font-mono text-[#D4AF37]">
                      Service: {rev.service}
                    </div>
                  </div>

                  <div className="text-[11px] font-mono text-[#A3969B]">
                    {rev.date}
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Rating Summary Bar with Reveal */}
        <RevealOnScroll effect="zoom" delay={150}>
          <div className="max-w-3xl mx-auto glass-salon rounded-2xl p-5 sm:p-6 border border-[#D4AF37]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#D4AF37] text-black font-black font-mono text-lg flex items-center justify-center shrink-0">
                5.0
              </div>
              <div>
                <div className="font-serif-luxury font-bold text-white text-lg">
                  PS Unisex Salon • Mile Centre
                </div>
                <div className="text-xs font-mono text-[#A3969B]">
                  100% Authentic Customer Satisfaction & Hygiene Standards
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/919440906313?text=Hi%20PS%20Unisex%20Salon,%20I%20saw%20your%20reviews%20and%20want%20to%20book."
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-black font-mono font-bold text-xs shadow-lg transition-transform hover:scale-105"
            >
              Chat & Book on WhatsApp
            </a>
          </div>
        </RevealOnScroll>

      </div>
    </section>
  );
}
