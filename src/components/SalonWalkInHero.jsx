import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Calendar, Scissors, ArrowDown, MapPin, Phone, MessageCircle, ArrowRight, Eye } from 'lucide-react';

/**
 * SalonWalkInHero:
 * Butter-Smooth 60/120 FPS 3D First-Person Continuous Walk-In Experience.
 *
 * Uses Linear Interpolation (LERP) physics in a requestAnimationFrame loop
 * so mouse-wheel jumps and trackpad steps are smoothly dampened into
 * cinematic, butter-like camera glides with zero stutter.
 */
export default function SalonWalkInHero({ onOpenBookingModal, onSelectCategory }) {
  const containerRef = useRef(null);
  
  // Target raw scroll progress vs smoothly interpolated LERP progress
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const [smoothProgress, setSmoothProgress] = useState(0);

  // Mouse look interpolation
  const targetMouseRef = useRef({ x: 0, y: 0 });
  const currentMouseRef = useRef({ x: 0, y: 0 });
  const [smoothMouse, setSmoothMouse] = useState({ x: 0, y: 0 });

  // Mouse move look-around parallax (simulates head movement)
  const handleMouseMove = (e) => {
    if (typeof window === 'undefined') return;
    const { innerWidth, innerHeight } = window;
    const normX = (e.clientX / innerWidth - 0.5) * 2;
    const normY = (e.clientY / innerHeight - 0.5) * 2;
    targetMouseRef.current = {
      x: normX * 12, // max 12px / tilt
      y: normY * 8
    };
  };

  useEffect(() => {
    let animId;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalDist = containerRef.current.offsetHeight - window.innerHeight;
      if (totalDist > 0) {
        const currentScroll = -rect.top;
        const raw = Math.min(Math.max(currentScroll / totalDist, 0), 1);
        targetProgressRef.current = raw;
      }
    };

    // Continuous 60/120 FPS Butter LERP Render Loop
    const renderLoop = () => {
      // Damping factor: 0.085 provides luxurious silk-smooth inertia
      const scrollDiff = targetProgressRef.current - currentProgressRef.current;
      if (Math.abs(scrollDiff) > 0.0001) {
        currentProgressRef.current += scrollDiff * 0.09;
        setSmoothProgress(currentProgressRef.current);
      }

      // Mouse look LERP
      const mouseDiffX = targetMouseRef.current.x - currentMouseRef.current.x;
      const mouseDiffY = targetMouseRef.current.y - currentMouseRef.current.y;
      if (Math.abs(mouseDiffX) > 0.01 || Math.abs(mouseDiffY) > 0.01) {
        currentMouseRef.current.x += mouseDiffX * 0.08;
        currentMouseRef.current.y += mouseDiffY * 0.08;
        setSmoothMouse({
          x: currentMouseRef.current.x,
          y: currentMouseRef.current.y
        });
      }

      animId = requestAnimationFrame(renderLoop);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    handleScroll();
    animId = requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  // Smooth Auto-Walk In trigger with animated gliding
  const handleStepInside = () => {
    if (!containerRef.current) return;
    const targetOffset = containerRef.current.offsetTop + containerRef.current.offsetHeight * 0.72;
    window.scrollTo({
      top: targetOffset,
      behavior: 'smooth'
    });
  };

  const handleHotspotClick = (action) => {
    if (action === 'book') {
      onOpenBookingModal();
    } else if (action === 'hair') {
      if (onSelectCategory) onSelectCategory('Hair');
      const el = document.getElementById('services');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'beauty') {
      if (onSelectCategory) onSelectCategory('Beauty');
      const el = document.getElementById('services');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'gallery') {
      const el = document.getElementById('gallery');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // =========================================================================
  // CONTINUOUS 3D CAMERA & DOOR PHYSICS (USING SILKY-SMOOTH LERP VALUES)
  // =========================================================================
  // Smooth door slide opening curve (0.05 to 0.32)
  const doorT = Math.min(Math.max((smoothProgress - 0.05) / 0.22, 0), 1);
  // EaseInOut cubic for natural physical door momentum
  const doorSlidePercent = (doorT < 0.5 ? 4 * doorT * doorT * doorT : 1 - Math.pow(-2 * doorT + 2, 3) / 2) * 100;

  // Exterior Zoom: Exponential camera acceleration
  const exteriorZoom = 1 + Math.pow(smoothProgress, 1.1) * 3.2;
  // Exterior Fade: Smooth cross-dissolve with zero sudden cut
  const exteriorOpacity = smoothProgress < 0.35 
    ? Math.max(1 - Math.pow(Math.max((smoothProgress - 0.20) / 0.14, 0), 1.5), 0)
    : 0;

  // Interior Hallway Glide (Stage 2)
  let s2Opacity = 0;
  let s2Scale = 0.8;
  if (smoothProgress >= 0.18 && smoothProgress <= 0.72) {
    if (smoothProgress < 0.36) {
      const t = (smoothProgress - 0.18) / 0.18;
      s2Opacity = Math.min(t * 1.3, 1);
      s2Scale = 0.8 + t * 0.2;
    } else if (smoothProgress <= 0.52) {
      s2Opacity = 1;
      s2Scale = 1.0;
    } else {
      const t = (smoothProgress - 0.52) / 0.18;
      s2Opacity = Math.max(1 - t * 1.5, 0);
      s2Scale = 1.0 + t * 1.4;
    }
  }

  // Styling Chair & Mirror View (Stage 3)
  let s3Opacity = 0;
  let s3Scale = 0.82;
  if (smoothProgress >= 0.52) {
    const t = Math.min((smoothProgress - 0.52) / 0.22, 1);
    s3Opacity = Math.pow(t, 1.2);
    s3Scale = 0.82 + t * 0.18;
  }

  const depthPercent = Math.round(smoothProgress * 100);

  return (
    <div
      id="entrance"
      ref={containerRef}
      className="relative w-full h-[400vh] bg-[#0A090A] select-none"
      style={{ willChange: 'transform' }}
    >
      {/* STICKY FULL-SCREEN CINEMATIC VIEWPORT */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex items-center justify-center bg-[#0A090A] perspective-1000">

        {/* ========================================================================= */}
        {/* STAGE 1: STANDING OUTSIDE PS UNISEX SALON FAÇADE (0% - 35% Scroll) */}
        {/* ========================================================================= */}
        <div
          className="absolute inset-0 flex flex-col justify-between p-5 sm:p-10 md:p-14 z-30 bg-[#0A090A]"
          style={{
            transform: `scale(${exteriorZoom}) translate3d(${smoothMouse.x * 0.8}px, ${smoothMouse.y * 0.6}px, 0) rotateY(${smoothMouse.x * 0.12}deg) rotateX(${-smoothMouse.y * 0.12}deg)`,
            opacity: exteriorOpacity,
            pointerEvents: smoothProgress < 0.25 ? 'auto' : 'none',
            visibility: exteriorOpacity > 0 ? 'visible' : 'hidden',
            willChange: 'transform, opacity',
            backfaceVisibility: 'hidden'
          }}
        >
          {/* Architectural Storefront Photo */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img
              src="/images/ps_exterior.jpg"
              alt="PS Unisex Salon Exterior Storefront at Mile Centre Allipuram"
              className="w-full h-full object-cover filter brightness-[0.74] contrast-[1.08] transform scale-105"
            />
            {/* Ambient Lighting & Vignette Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A090A] via-transparent to-[#0A090A]/85" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A090A]/80 via-transparent to-[#0A090A]/50" />
            <div className="absolute inset-0 bg-radial-at-c from-transparent via-black/20 to-black/70" />

            {/* 3D Glass Double Entrance Doors with Gold Framing */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
              {/* Left Glass Door */}
              <div
                className="w-1/2 h-full border-r-2 border-[#D4AF37]/90 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-[#D4AF37]/25 backdrop-blur-[2px] shadow-[0_0_50px_rgba(212,175,55,0.35)] flex items-center justify-end pr-6"
                style={{
                  transform: `translate3d(-${doorSlidePercent}%, 0, 0)`,
                  willChange: 'transform'
                }}
              >
                <div className="font-mono text-[10px] sm:text-xs text-[#F3E5AB] font-black uppercase tracking-widest rotate-[-90deg] bg-black/85 px-3 py-1.5 rounded border border-[#D4AF37]/50 shadow-xl">
                  PS ENTRANCE
                </div>
              </div>

              {/* Right Glass Door */}
              <div
                className="w-1/2 h-full border-l-2 border-[#D4AF37]/90 bg-gradient-to-l from-transparent via-[#D4AF37]/10 to-[#D4AF37]/25 backdrop-blur-[2px] shadow-[0_0_50px_rgba(212,175,55,0.35)] flex items-center justify-start pl-6"
                style={{
                  transform: `translate3d(${doorSlidePercent}%, 0, 0)`,
                  willChange: 'transform'
                }}
              >
                <div className="font-mono text-[10px] sm:text-xs text-[#F3E5AB] font-black uppercase tracking-widest rotate-90 bg-black/85 px-3 py-1.5 rounded border border-[#D4AF37]/50 shadow-xl">
                  PUSH TO ENTER
                </div>
              </div>
            </div>
          </div>

          {/* Top Status Bar */}
          <div className="relative z-30 flex items-center justify-between pt-16 sm:pt-14">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-[#D4AF37]/40 text-[11px] font-mono text-[#F3E5AB] shadow-xl">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-ping" />
              <span className="font-bold tracking-wider">LIVE 3D SALON VIEW • ALLIPURAM, AP</span>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-white/80 bg-black/70 px-3 py-1.5 rounded-full border border-white/10 hidden sm:flex">
              <Eye size={13} className="text-[#D4AF37]" />
              <span>Move mouse to look around</span>
            </div>
          </div>

          {/* Central Hero Typography */}
          <div className="relative z-30 max-w-3xl my-auto py-6">
            <div className="font-mono text-xs text-[#D4AF37] font-semibold tracking-widest uppercase mb-3 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-[#D4AF37]" />
              <span>UNISEX SALON & BEAUTY PARLOUR</span>
            </div>

            <h1 className="font-serif-luxury text-5xl sm:text-7xl md:text-8xl text-white tracking-tight leading-[0.92] drop-shadow-[0_15px_40px_rgba(0,0,0,0.95)]">
              STYLE STARTS <br />
              <span className="shimmer-gold-text">WITH YOU.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm sm:text-base text-[#EBE4D8]/90 font-light leading-relaxed drop-shadow-md">
              Your style is personal. Your experience should be too. Welcome to <strong className="text-white font-medium">PS Unisex Salon</strong> at Mile Centre, Allipuram.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                onClick={handleStepInside}
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] hover:from-[#F3E5AB] hover:to-[#D4AF37] text-black font-mono font-bold text-xs sm:text-sm tracking-wider uppercase shadow-xl shadow-[#D4AF37]/35 transition-all hover:scale-105 cursor-pointer"
              >
                <span>STEP INSIDE</span>
                <ArrowRight size={16} />
              </button>

              <button
                onClick={() => onOpenBookingModal()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-black/70 hover:bg-black/90 text-white border border-[#D4AF37]/40 font-mono text-xs sm:text-sm font-semibold transition-all hover:border-[#D4AF37]"
              >
                <Calendar size={15} className="text-[#D4AF37]" />
                <span>BOOK YOUR VISIT</span>
              </button>
            </div>
          </div>

          {/* Bottom Prompt Bar */}
          <div className="relative z-30 flex items-end justify-between">
            <div className="flex items-center gap-2 text-xs font-mono text-[#A3969B]">
              <MapPin size={13} className="text-[#D4AF37]" />
              <span>Mile Centre, 3rd, Mypadu Rd, Allipuram</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-[#F3E5AB] uppercase tracking-widest hidden md:inline">
                SCROLL TO WALK IN ↓
              </span>
              <div
                onClick={handleStepInside}
                className="w-10 h-10 rounded-full bg-[#D4AF37] text-black flex items-center justify-center animate-bounce shadow-xl cursor-pointer hover:bg-[#F3E5AB] transition-colors"
                title="Click to walk in"
              >
                <ArrowDown size={17} className="stroke-[2.5]" />
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* STAGE 2: INSIDE THE SALON HALLWAY & STYLING AISLE (20% - 70% Scroll) */}
        {/* ========================================================================= */}
        <div
          className="absolute inset-0 flex items-center justify-between p-6 sm:p-12 md:p-16 z-20 bg-[#0A090A]"
          style={{
            transform: `scale(${s2Scale}) translate3d(${smoothMouse.x * 0.5}px, ${smoothMouse.y * 0.4}px, 0)`,
            opacity: s2Opacity,
            pointerEvents: smoothProgress >= 0.22 && smoothProgress <= 0.58 ? 'auto' : 'none',
            visibility: s2Opacity > 0 ? 'visible' : 'hidden',
            willChange: 'transform, opacity',
            backfaceVisibility: 'hidden'
          }}
        >
          {/* Inside Salon Photo */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img
              src="/images/ps_interior.jpg"
              alt="Inside PS Unisex Salon Reception and Styling Hall"
              className="w-full h-full object-cover filter brightness-[0.7] contrast-[1.1] transform scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A090A] via-transparent to-[#0A090A]/85" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A090A]/90 via-[#0A090A]/40 to-transparent" />
          </div>

          {/* Interactive Floating Hotspots in 3D Scene */}
          <div className="absolute inset-0 pointer-events-auto z-15 hidden md:block">
            {/* Hotspot 1: Hair & Styling Station */}
            <div className="absolute top-[48%] left-[22%] -translate-x-1/2 -translate-y-1/2 group">
              <button
                onClick={() => handleHotspotClick('hair')}
                className="w-8 h-8 rounded-full bg-[#D4AF37] text-black flex items-center justify-center hotspot-pulse cursor-pointer shadow-xl group-hover:scale-125 transition-transform"
                title="Explore Hair & Styling"
              >
                <Scissors size={15} />
              </button>
              <div className="absolute left-10 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/90 text-white text-xs font-mono px-3 py-1.5 rounded-lg border border-[#D4AF37]/40 whitespace-nowrap pointer-events-none shadow-2xl">
                <span className="text-[#D4AF37] font-bold">HAIR & STYLING</span> → Click to view
              </div>
            </div>

            {/* Hotspot 2: Reception & Booking */}
            <div className="absolute top-[45%] right-[22%] -translate-x-1/2 -translate-y-1/2 group">
              <button
                onClick={() => handleHotspotClick('book')}
                className="w-8 h-8 rounded-full bg-[#F3E5AB] text-black flex items-center justify-center hotspot-pulse cursor-pointer shadow-xl group-hover:scale-125 transition-transform"
                title="Book with Reception"
              >
                <Calendar size={15} />
              </button>
              <div className="absolute right-10 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/90 text-white text-xs font-mono px-3 py-1.5 rounded-lg border border-[#D4AF37]/40 whitespace-nowrap pointer-events-none shadow-2xl">
                <span className="text-[#F3E5AB] font-bold">RECEPTION DESK</span> → Book Visit
              </div>
            </div>

            {/* Hotspot 3: Beauty Lounge */}
            <div className="absolute top-[68%] left-[38%] -translate-x-1/2 -translate-y-1/2 group">
              <button
                onClick={() => handleHotspotClick('beauty')}
                className="w-8 h-8 rounded-full bg-[#D4AF37] text-black flex items-center justify-center hotspot-pulse cursor-pointer shadow-xl group-hover:scale-125 transition-transform"
                title="Discover Beauty & Care"
              >
                <Sparkles size={15} />
              </button>
              <div className="absolute left-10 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/90 text-white text-xs font-mono px-3 py-1.5 rounded-lg border border-[#D4AF37]/40 whitespace-nowrap pointer-events-none shadow-2xl">
                <span className="text-[#D4AF37] font-bold">BEAUTY & SKINCARE</span> → Discover
              </div>
            </div>
          </div>

          {/* Integrated Architectural Information Card */}
          <div className="relative z-20 max-w-xl w-full glass-salon-gold rounded-3xl p-6 sm:p-9 border border-[#D4AF37]/35 shadow-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-xs font-mono font-bold text-[#F3E5AB]">
              <Sparkles size={13} className="text-[#D4AF37]" />
              <span>INSIDE PS UNISEX SALON // MAIN STYLING HALL</span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-5xl text-white tracking-tight leading-tight">
              A Space for Style & <br />
              <span className="text-[#D4AF37]">Self-Expression.</span>
            </h2>

            <p className="text-xs sm:text-sm text-[#A3969B] leading-relaxed">
              Warm lighting, comfortable styling chairs, and dedicated care for hair, grooming, and beauty. Every detail is crafted to help you look good and feel confident.
            </p>

            {/* Quick Hotspot Exploration Buttons */}
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <button
                onClick={() => handleHotspotClick('hair')}
                className="p-3 rounded-2xl bg-black/60 hover:bg-[#D4AF37]/15 border border-white/10 hover:border-[#D4AF37]/50 text-left transition-all cursor-pointer group"
              >
                <div className="font-mono text-xs font-bold text-white group-hover:text-[#F3E5AB] flex items-center justify-between">
                  <span>HAIR & STYLING</span>
                  <ArrowRight size={12} className="text-[#D4AF37]" />
                </div>
                <div className="text-[10px] text-[#A3969B] mt-0.5">Cuts, Coloring & Care</div>
              </button>

              <button
                onClick={() => handleHotspotClick('beauty')}
                className="p-3 rounded-2xl bg-black/60 hover:bg-[#D4AF37]/15 border border-white/10 hover:border-[#D4AF37]/50 text-left transition-all cursor-pointer group"
              >
                <div className="font-mono text-xs font-bold text-white group-hover:text-[#F3E5AB] flex items-center justify-between">
                  <span>BEAUTY & CARE</span>
                  <ArrowRight size={12} className="text-[#D4AF37]" />
                </div>
                <div className="text-[10px] text-[#A3969B] mt-0.5">Glow, Facials & Grooming</div>
              </button>
            </div>

            <div className="text-[11px] font-mono text-[#F3E5AB] flex items-center gap-2 pt-1">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-ping" />
              <span>CONTINUE SCROLLING TO TAKE YOUR SEAT AT THE MIRROR ↓</span>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* STAGE 3: SITTING AT THE STYLING MIRROR (52% - 100% Scroll) */}
        {/* ========================================================================= */}
        <div
          className="absolute inset-0 flex items-center justify-center p-6 sm:p-10 z-30 bg-[#0A090A]"
          style={{
            transform: `scale(${s3Scale}) translate3d(${smoothMouse.x * 0.4}px, ${smoothMouse.y * 0.3}px, 0)`,
            opacity: s3Opacity,
            pointerEvents: smoothProgress >= 0.58 ? 'auto' : 'none',
            visibility: s3Opacity > 0 ? 'visible' : 'hidden',
            willChange: 'transform, opacity',
            backfaceVisibility: 'hidden'
          }}
        >
          {/* Sitting in Chair Photo */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img
              src="/images/ps_chair.jpg"
              alt="First person POV sitting in styling chair facing illuminated mirror at PS Unisex Salon"
              className="w-full h-full object-cover filter brightness-[0.7] contrast-[1.08] transform scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A090A] via-transparent to-[#0A090A]/85" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A090A]/85 via-transparent to-[#0A090A]/85" />
          </div>

          {/* Interactive Styling Consultation Card */}
          <div className="relative z-20 max-w-2xl w-full glass-salon-gold rounded-3xl p-6 sm:p-10 border border-[#D4AF37]/45 shadow-2xl text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-xs font-mono font-bold text-[#F3E5AB]">
              <Scissors size={13} className="text-[#D4AF37]" />
              <span>YOUR CHAIR IS READY // SELECT YOUR SERVICE</span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl text-white tracking-tight leading-none">
              TAKE A SEAT. <br />
              <span className="shimmer-gold-text">LOOK GOOD. FEEL CONFIDENT.</span>
            </h2>

            <p className="text-xs sm:text-sm text-[#A3969B] max-w-md mx-auto leading-relaxed">
              You have walked through the entrance and taken your seat at PS Unisex Salon. Ready to plan your fresh look?
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => onOpenBookingModal()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-black font-extrabold text-xs sm:text-sm font-mono shadow-xl shadow-[#D4AF37]/35 hover:scale-105 transition-all cursor-pointer"
              >
                <Calendar size={16} />
                <span>BOOK APPOINTMENT</span>
              </button>

              <a
                href="tel:+919440906313"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-black/80 hover:bg-black text-white border border-[#D4AF37]/40 font-mono font-bold text-xs sm:text-sm shadow-lg hover:border-[#D4AF37] transition-all"
              >
                <Phone size={15} className="text-[#D4AF37]" />
                <span>CALL: +91 94409 06313</span>
              </a>

              <a
                href="https://wa.me/919440906313?text=Hi%20PS%20Unisex%20Salon,%20I%20am%20exploring%20your%20services%20and%20would%20like%20to%20know%20availability."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-[#25D366]/20 hover:bg-[#25D366] text-[#25D366] hover:text-black border border-[#25D366]/40 font-mono font-bold text-xs sm:text-sm shadow-lg hover:scale-105 transition-all"
              >
                <MessageCircle size={16} />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="pt-2">
              <a
                href="#services"
                className="text-[11px] font-mono text-[#F3E5AB] hover:underline inline-flex items-center gap-1"
              >
                <span>Or explore our services collection below</span>
                <ArrowDown size={11} />
              </a>
            </div>
          </div>
        </div>

        {/* Real-time Walk-in HUD Meter (Bottom Left) */}
        <div className="absolute bottom-5 left-5 z-40 bg-black/85 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-[#D4AF37]/30 font-mono text-xs text-white shadow-2xl flex items-center gap-3 pointer-events-none">
          <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] animate-ping" />
          <div>
            <span className="text-[#A3969B]">CAMERA JOURNEY:</span>{' '}
            <strong className="text-[#D4AF37]">{depthPercent}%</strong>
            <span className="text-[#A3969B] mx-2">|</span>
            <span className="text-white font-semibold">
              {smoothProgress < 0.28 && "1. OUTSIDE FAÇADE"}
              {smoothProgress >= 0.28 && smoothProgress < 0.58 && "2. MAIN STYLING AISLE"}
              {smoothProgress >= 0.58 && "3. STYLING CHAIR & MIRROR"}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
