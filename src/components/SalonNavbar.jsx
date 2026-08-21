import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Menu, X, MessageCircle, Scissors } from 'lucide-react';

export default function SalonNavbar({ onOpenBookingModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Location & Contact', href: '#location' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0A090A]/95 backdrop-blur-xl border-b border-[#D4AF37]/20 py-3 shadow-2xl shadow-black/80'
            : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent py-4'
        }`}
      >
        <div className="site-container flex items-center justify-between">
          
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] via-[#F3E5AB] to-[#C5A059] flex items-center justify-center font-serif-luxury font-bold text-lg text-black shadow-lg shadow-[#D4AF37]/25 group-hover:scale-105 transition-transform">
              PS
            </div>
            <div className="flex flex-col">
              <span className="font-serif-luxury font-bold text-lg sm:text-xl text-white tracking-wider leading-none">
                PS UNISEX SALON
              </span>
              <span className="font-mono text-[9px] text-[#D4AF37] tracking-widest uppercase mt-0.5">
                Mile Centre • Allipuram
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-mono text-xs text-[#A3969B] hover:text-[#F3E5AB] tracking-wider uppercase transition-colors relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* CTA Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="https://wa.me/919440906313?text=Hi%20PS%20Unisex%20Salon,%20I%20would%20like%20to%20plan%20a%20visit."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#25D366]/15 hover:bg-[#25D366] text-[#25D366] hover:text-black border border-[#25D366]/30 text-xs font-mono font-bold transition-all"
            >
              <MessageCircle size={14} />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={onOpenBookingModal}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] hover:from-[#F3E5AB] hover:to-[#D4AF37] text-black font-mono font-bold text-xs shadow-lg shadow-[#D4AF37]/30 transition-all hover:scale-105 cursor-pointer"
            >
              <Calendar size={13} className="stroke-[2.5]" />
              <span>BOOK VISIT</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={onOpenBookingModal}
              className="px-3.5 py-1.5 rounded-full bg-[#D4AF37] text-black font-mono font-bold text-[11px] cursor-pointer"
            >
              BOOK
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-black/60 border border-white/15 text-white hover:text-[#D4AF37] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0A090A]/95 backdrop-blur-2xl flex flex-col justify-between p-6 pt-24 md:hidden border-b border-[#D4AF37]/30">
          <div className="space-y-4">
            <div className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest border-b border-white/10 pb-2">
              PS UNISEX SALON • MENU
            </div>
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="font-serif-luxury text-2xl text-white hover:text-[#D4AF37] transition-colors py-1"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-6 border-t border-white/10">
            <a
              href="https://wa.me/919440906313?text=Hi%20PS%20Unisex%20Salon,%20I%20would%20like%20to%20plan%20a%20visit."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#25D366] font-mono text-sm font-bold text-black"
            >
              <MessageCircle size={17} />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href="tel:+919440906313"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/15 font-mono text-sm text-white"
            >
              <Phone size={15} className="text-[#D4AF37]" />
              <span>Call: +91 94409 06313</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBookingModal();
              }}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] font-mono font-bold text-sm text-black shadow-xl"
            >
              <Calendar size={16} />
              <span>BOOK APPOINTMENT</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
