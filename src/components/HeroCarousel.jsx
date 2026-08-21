import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Phone, MessageCircle, Sparkles, Clock, MapPin, ArrowRight, ArrowDown } from 'lucide-react';

export default function HeroCarousel({ onOpenBookingModal }) {
  const slides = [
    {
      id: 1,
      image: '/images/ps_interior.jpg',
      badge: 'WELCOME TO PS UNISEX SALON • ALLIPURAM',
      title: 'LOOK GOOD.',
      highlight: 'FEEL CONFIDENT.',
      description: 'Your premier destination for professional haircuts, precision beard styling, and revitalizing skin facials in a clean, modern unisex salon.',
      primaryBtn: 'BOOK APPOINTMENT',
      primaryAction: () => onOpenBookingModal(),
      secondaryBtn: 'EXPLORE SERVICES',
      secondaryHref: '#services',
      tagline: '5.0 ★ Top Rated Salon at Mile Centre, Allipuram'
    },
    {
      id: 2,
      image: '/images/ps_hair.jpg',
      badge: 'HAIR CUTTING & STYLING EXPERTS',
      title: 'PRECISION CUTS &',
      highlight: 'VIBRANT COLOR.',
      description: 'From modern fade cuts and creative hair styling to deep hair spa treatments and premium ammonia-free coloring tailored to your look.',
      primaryBtn: 'BOOK HAIR SERVICE',
      primaryAction: () => onOpenBookingModal('Signature Haircut & Hair Wash'),
      secondaryBtn: 'VIEW HAIR MENU',
      secondaryHref: '#services',
      tagline: 'Customized for Men, Women & Kids'
    },
    {
      id: 3,
      image: '/images/ps_beauty.jpg',
      badge: 'SKINCARE & REJUVENATION',
      title: 'HERBAL FACIALS &',
      highlight: 'GLOW THERAPY.',
      description: 'Pamper your skin with purifying cleanses, sun-tan reduction packs, soothing face massages, and head-to-toe relaxation care.',
      primaryBtn: 'BOOK SKINCARE',
      primaryAction: () => onOpenBookingModal('Herbal & Fruit Glow Facial'),
      secondaryBtn: 'VIEW BEAUTY MENU',
      secondaryHref: '#services',
      tagline: 'Gentle & Hygienic Botanical Care'
    },
    {
      id: 4,
      image: '/images/ps_chair.jpg',
      badge: 'PERSONAL GROOMING & CARE',
      title: 'SHARP BEARD &',
      highlight: 'MEN & WOMEN GROOMING.',
      description: 'Clean razor contouring, beard softening therapy, manicure, pedicure, and head massage for everyday freshness.',
      primaryBtn: 'BOOK GROOMING',
      primaryAction: () => onOpenBookingModal('Precision Beard Shaping & Razor Trim'),
      secondaryBtn: 'WHATSAPP US',
      secondaryHref: 'https://wa.me/919440906313?text=Hi%20PS%20Unisex%20Salon,%20I%20would%20like%20to%20know%20more%20about%20your%20services.',
      isExternal: true,
      tagline: 'Sanitized Tools & Clean Towels'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const SLIDE_DURATION = 5000; // 5 seconds per slide

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  // Continuous reliable Auto-slide timer
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [nextSlide, currentSlide]);

  // Touch Swipe Handlers for mobile
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  const handleScrollDown = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative w-full h-[100dvh] min-h-[680px] overflow-hidden bg-[#0A090A] select-none flex flex-col justify-between"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Slides */}
      {slides.map((slide, index) => {
        const isActive = index === currentSlide;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Slide Background Image with slow cinematic Ken Burns zoom */}
            <div className="absolute inset-0 overflow-hidden">
              <img
                src={slide.image}
                alt={slide.title}
                className={`w-full h-full object-cover filter brightness-[0.55] contrast-[1.1] transition-transform duration-[6000ms] ease-out ${
                  isActive ? 'scale-110' : 'scale-100'
                }`}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
              {/* Luxury Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A090A] via-[#0A090A]/40 to-black/85" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0A090A]/95 via-[#0A090A]/65 to-transparent" />
              <div className="absolute inset-0 bg-radial-at-c from-transparent via-black/30 to-black/80" />
            </div>

            {/* Slide Content Container (Pushed well DOWN below navbar with generous margin) */}
            <div className="site-container h-full relative z-20 flex flex-col justify-center pt-28 sm:pt-36 md:pt-40 pb-20 sm:pb-24">
              <div className="max-w-3xl space-y-4 sm:space-y-5">
                
                {/* Gold Pill Badge */}
                <div>
                  <div
                    className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/20 backdrop-blur-md border border-[#D4AF37]/45 text-[10px] sm:text-xs font-mono font-bold text-[#F3E5AB] tracking-wider uppercase shadow-xl transition-all duration-700 delay-100 ${
                      isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                  >
                    <Sparkles size={13} className="text-[#D4AF37] animate-pulse" />
                    <span>{slide.badge}</span>
                  </div>
                </div>

                {/* Main Headline */}
                <h1
                  className={`font-serif-luxury text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight leading-[1.04] drop-shadow-2xl transition-all duration-700 delay-200 ${
                    isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  {slide.title} <br />
                  <span className="shimmer-gold-text">{slide.highlight}</span>
                </h1>

                {/* Subtitle */}
                <p
                  className={`text-sm sm:text-base md:text-lg text-[#EBE4D8]/95 max-w-2xl font-light leading-relaxed drop-shadow-md transition-all duration-700 delay-300 ${
                    isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  {slide.description}
                </p>

                {/* Action Buttons */}
                <div
                  className={`pt-2 sm:pt-3 flex flex-wrap items-center gap-3.5 transition-all duration-700 delay-400 ${
                    isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  <button
                    onClick={slide.primaryAction}
                    className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] hover:from-[#F3E5AB] hover:to-[#D4AF37] text-black font-mono font-bold text-xs sm:text-sm tracking-wider uppercase shadow-2xl shadow-[#D4AF37]/35 transition-all hover:scale-105 cursor-pointer"
                  >
                    <Calendar size={16} className="stroke-[2.5]" />
                    <span>{slide.primaryBtn}</span>
                  </button>

                  {slide.isExternal ? (
                    <a
                      href={slide.secondaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 sm:px-7 py-3.5 sm:py-4 rounded-full bg-[#25D366]/20 hover:bg-[#25D366] text-[#25D366] hover:text-black border border-[#25D366]/40 font-mono font-bold text-xs sm:text-sm shadow-lg hover:scale-105 transition-all"
                    >
                      <MessageCircle size={16} />
                      <span>{slide.secondaryBtn}</span>
                    </a>
                  ) : (
                    <a
                      href={slide.secondaryHref}
                      className="inline-flex items-center gap-2 px-5 sm:px-7 py-3.5 sm:py-4 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 hover:border-[#D4AF37]/60 font-mono font-semibold text-xs sm:text-sm transition-all"
                    >
                      <span>{slide.secondaryBtn}</span>
                      <ArrowRight size={15} />
                    </a>
                  )}

                  <a
                    href="tel:+919440906313"
                    className="hidden lg:inline-flex items-center gap-2 px-4 py-3.5 sm:py-4 rounded-full bg-white/5 hover:bg-white/10 text-white/90 border border-white/10 font-mono text-xs transition-colors"
                  >
                    <Phone size={14} className="text-[#D4AF37]" />
                    <span>+91 94409 06313</span>
                  </a>
                </div>

                {/* Trust Badge */}
                <div
                  className={`pt-1 flex items-center gap-2 text-xs font-mono text-[#D4AF37] transition-all duration-700 delay-500 ${
                    isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-ping" />
                  <span>{slide.tagline}</span>
                </div>

              </div>
            </div>
          </div>
        );
      })}

      {/* Prev Slide Navigation Arrow */}
      <button
        onClick={prevSlide}
        aria-label="Previous Slide"
        className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-black/60 hover:bg-[#D4AF37] text-white hover:text-black border border-white/15 hover:border-[#D4AF37] flex items-center justify-center transition-all cursor-pointer backdrop-blur-md shadow-2xl hover:scale-110"
      >
        <ChevronLeft size={24} />
      </button>

      {/* Next Slide Navigation Arrow */}
      <button
        onClick={nextSlide}
        aria-label="Next Slide"
        className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-black/60 hover:bg-[#D4AF37] text-white hover:text-black border border-white/15 hover:border-[#D4AF37] flex items-center justify-center transition-all cursor-pointer backdrop-blur-md shadow-2xl hover:scale-110"
      >
        <ChevronRight size={24} />
      </button>

      {/* Carousel Dots with Dynamic Progress Bar */}
      <div className="absolute bottom-14 sm:bottom-12 left-0 right-0 z-30 flex items-center justify-center gap-3">
        {slides.map((_, idx) => {
          const isActive = idx === currentSlide;
          return (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className="relative h-2.5 sm:h-3 rounded-full overflow-hidden transition-all cursor-pointer bg-white/20 hover:bg-white/40 group"
              style={{ width: isActive ? '48px' : '12px' }}
            >
              {isActive && (
                <div
                  key={currentSlide}
                  className="h-full bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] rounded-full"
                  style={{
                    animation: `progressAnim ${SLIDE_DURATION}ms linear forwards`
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
        <button
          onClick={handleScrollDown}
          className="text-[#A3969B] hover:text-[#F3E5AB] transition-colors flex flex-col items-center gap-0.5 cursor-pointer group"
          aria-label="Scroll down to explore"
        >
          <span className="font-mono text-[9px] tracking-widest uppercase text-[#D4AF37]/80 group-hover:text-[#D4AF37]">
            EXPLORE
          </span>
          <ArrowDown size={13} className="animate-bounce text-[#D4AF37]" />
        </button>
      </div>

      {/* CSS Animation Keyframes for Progress Bar */}
      <style>{`
        @keyframes progressAnim {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>

    </section>
  );
}
