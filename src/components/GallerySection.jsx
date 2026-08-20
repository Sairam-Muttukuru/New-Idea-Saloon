import React, { useState } from 'react';
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';

export default function GallerySection() {
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  const galleryItems = [
    {
      src: '/images/ps_exterior.jpg',
      title: 'Salon Façade & Entrance',
      category: 'Exterior Atmosphere',
      desc: 'Welcoming glowing storefront of PS Unisex Salon at Mile Centre, Allipuram at dusk.'
    },
    {
      src: '/images/ps_interior.jpg',
      title: 'Reception & Main Styling Hall',
      category: 'Interior Design',
      desc: 'Spacious styling aisle lined with modern backlit circular vanity mirrors and warm ambient lighting.'
    },
    {
      src: '/images/ps_chair.jpg',
      title: 'First-Person Styling Chair POV',
      category: 'Client Experience',
      desc: 'Comfortable leather styling chair facing the illuminated vanity mirror and marble counter.'
    },
    {
      src: '/images/ps_hair.jpg',
      title: 'Precision Cut & Hair Artistry',
      category: 'Styling in Action',
      desc: 'Attentive, customized haircut and shaping tailored to each client’s unique style and facial profile.'
    },
    {
      src: '/images/ps_beauty.jpg',
      title: 'Rejuvenating Beauty & Facial Lounge',
      category: 'Skincare & Glow',
      desc: 'Serene spa and skincare treatment area designed for calming relaxation and radiant skin glow.'
    }
  ];

  const openLightbox = (index) => {
    setActiveImageIndex(index);
  };

  const closeLightbox = () => {
    setActiveImageIndex(null);
  };

  const nextImage = () => {
    if (activeImageIndex !== null) {
      setActiveImageIndex((activeImageIndex + 1) % galleryItems.length);
    }
  };

  const prevImage = () => {
    if (activeImageIndex !== null) {
      setActiveImageIndex((activeImageIndex - 1 + galleryItems.length) % galleryItems.length);
    }
  };

  return (
    <section id="gallery" className="py-24 sm:py-32 relative bg-[#090809] border-t border-[#D4AF37]/20 overflow-hidden">
      
      <div className="site-container relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-xs font-mono font-bold text-[#F3E5AB] uppercase tracking-widest mb-4">
              <Sparkles size={13} className="text-[#D4AF37]" />
              <span>THE VISUAL JOURNEY</span>
            </div>

            <h2 className="font-serif-luxury text-4xl sm:text-6xl text-white tracking-tight leading-tight">
              INSIDE PS UNISEX SALON. <br />
              <span className="shimmer-gold-text">Moments of Care.</span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#A3969B]">
              A glimpse into our physical space, attentive services, and modern salon environment. Click any photograph to expand.
            </p>
          </div>

          <div className="text-xs font-mono text-[#D4AF37] flex items-center gap-2">
            <Eye size={14} />
            <span>5 Curated Showcase Views</span>
          </div>
        </div>

        {/* Editorial Asymmetrical Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Main Hero Shot (Spans 7 cols) */}
          <div
            onClick={() => openLightbox(0)}
            className="md:col-span-7 group relative rounded-3xl overflow-hidden border border-[#D4AF37]/25 hover:border-[#D4AF37]/70 cursor-pointer h-[380px] sm:h-[480px] shadow-2xl transition-all"
          >
            <img
              src={galleryItems[0].src}
              alt={galleryItems[0].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.85]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A090A] via-[#0A090A]/30 to-transparent" />
            
            <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 size={16} />
            </div>

            <div className="absolute bottom-6 left-6 right-6">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold mb-1">
                {galleryItems[0].category}
              </div>
              <h3 className="font-serif-luxury text-2xl text-white font-bold">
                {galleryItems[0].title}
              </h3>
              <p className="text-xs text-[#A3969B] mt-1 line-clamp-1">
                {galleryItems[0].desc}
              </p>
            </div>
          </div>

          {/* Secondary Shot (Spans 5 cols) */}
          <div
            onClick={() => openLightbox(1)}
            className="md:col-span-5 group relative rounded-3xl overflow-hidden border border-[#D4AF37]/25 hover:border-[#D4AF37]/70 cursor-pointer h-[380px] sm:h-[480px] shadow-2xl transition-all"
          >
            <img
              src={galleryItems[1].src}
              alt={galleryItems[1].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.85]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A090A] via-[#0A090A]/30 to-transparent" />

            <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 size={16} />
            </div>

            <div className="absolute bottom-6 left-6 right-6">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold mb-1">
                {galleryItems[1].category}
              </div>
              <h3 className="font-serif-luxury text-2xl text-white font-bold">
                {galleryItems[1].title}
              </h3>
              <p className="text-xs text-[#A3969B] mt-1 line-clamp-1">
                {galleryItems[1].desc}
              </p>
            </div>
          </div>

          {/* 3 Bottom Equal Cards (Spans 4 cols each) */}
          {galleryItems.slice(2).map((item, idx) => (
            <div
              key={idx + 2}
              onClick={() => openLightbox(idx + 2)}
              className="md:col-span-4 group relative rounded-3xl overflow-hidden border border-[#D4AF37]/25 hover:border-[#D4AF37]/70 cursor-pointer h-[320px] shadow-2xl transition-all"
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.85]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A090A] via-[#0A090A]/30 to-transparent" />

              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 size={14} />
              </div>

              <div className="absolute bottom-5 left-5 right-5">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold mb-1">
                  {item.category}
                </div>
                <h3 className="font-serif-luxury text-xl text-white font-bold">
                  {item.title}
                </h3>
                <p className="text-xs text-[#A3969B] mt-1 line-clamp-1">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeImageIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8">
          
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X size={22} />
          </button>

          {/* Prev button */}
          <button
            onClick={prevImage}
            className="absolute left-4 sm:left-8 z-50 w-12 h-12 rounded-full bg-black/70 hover:bg-[#D4AF37] hover:text-black border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
            aria-label="Previous Image"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Next button */}
          <button
            onClick={nextImage}
            className="absolute right-4 sm:right-8 z-50 w-12 h-12 rounded-full bg-black/70 hover:bg-[#D4AF37] hover:text-black border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
            aria-label="Next Image"
          >
            <ChevronRight size={24} />
          </button>

          {/* Modal Content */}
          <div className="max-w-5xl w-full max-h-[85vh] flex flex-col items-center">
            <div className="relative rounded-3xl overflow-hidden border border-[#D4AF37]/40 shadow-2xl max-h-[70vh]">
              <img
                src={galleryItems[activeImageIndex].src}
                alt={galleryItems[activeImageIndex].title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            {/* Caption */}
            <div className="mt-5 text-center max-w-2xl space-y-1">
              <div className="font-mono text-xs uppercase tracking-widest text-[#D4AF37] font-bold">
                {galleryItems[activeImageIndex].category} • {activeImageIndex + 1} / {galleryItems.length}
              </div>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl text-white font-bold">
                {galleryItems[activeImageIndex].title}
              </h3>
              <p className="text-xs sm:text-sm text-[#A3969B]">
                {galleryItems[activeImageIndex].desc}
              </p>
            </div>
          </div>

        </div>
      )}

    </section>
  );
}
