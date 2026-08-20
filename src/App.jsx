import React, { useState } from 'react';
import SalonNavbar from './components/SalonNavbar';
import SalonWalkInHero from './components/SalonWalkInHero';
import ServicesSection from './components/ServicesSection';
import WhyChooseUs from './components/WhyChooseUs';
import AboutSection from './components/AboutSection';
import GallerySection from './components/GallerySection';
import ReviewsSection from './components/ReviewsSection';
import ConversionCTA from './components/ConversionCTA';
import LocationSection from './components/LocationSection';
import SalonFooter from './components/SalonFooter';
import FloatingActions from './components/FloatingActions';
import AppointmentBookingModal from './components/AppointmentBookingModal';

export default function App() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const handleOpenBookingModal = (serviceName = '') => {
    if (typeof serviceName === 'string' && serviceName.length > 0) {
      setPreselectedService(serviceName);
    } else {
      setPreselectedService('');
    }
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
  };

  const handleSelectCategory = (category) => {
    setActiveCategory(category);
  };

  return (
    <div className="min-h-screen bg-[#0A090A] text-[#FAF7F2] flex flex-col relative selection:bg-[#D4AF37] selection:text-black">
      
      {/* LUXURY ADAPTIVE NAVIGATION */}
      <SalonNavbar onOpenBookingModal={() => handleOpenBookingModal()} />

      {/* 3D FIRST-PERSON WALK-IN HERO (FAÇADE → ENTRANCE → INSIDE → STYLING CHAIR) */}
      <SalonWalkInHero
        onOpenBookingModal={handleOpenBookingModal}
        onSelectCategory={handleSelectCategory}
      />

      {/* EDITORIAL SERVICES DISCOVERY COLLECTION */}
      <ServicesSection
        onOpenBookingModal={handleOpenBookingModal}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* WHY CHOOSE PS UNISEX SALON - 4 VALUE PILLARS */}
      <WhyChooseUs onOpenBookingModal={handleOpenBookingModal} />

      {/* ABOUT SECTION: YOUR STYLE. YOUR SPACE. */}
      <AboutSection onOpenBookingModal={handleOpenBookingModal} />

      {/* VISUAL SHOWCASE GALLERY & LIGHTBOX */}
      <GallerySection />

      {/* AUTHENTIC 5.0 STAR REVIEWS & TRUST */}
      <ReviewsSection />

      {/* HIGH-CONVERTING CTA BANNER */}
      <ConversionCTA onOpenBookingModal={handleOpenBookingModal} />

      {/* LOCATION & GOOGLE MAPS CARD (MILE CENTRE, ALLIPURAM) */}
      <LocationSection onOpenBookingModal={handleOpenBookingModal} />

      {/* LUXURY EDITORIAL FOOTER */}
      <SalonFooter onOpenBookingModal={handleOpenBookingModal} />

      {/* FLOATING ACTION HUB (WHATSAPP, CALL & AMBIENCE SOUND) */}
      <FloatingActions />

      {/* APPOINTMENT BOOKING MODAL */}
      <AppointmentBookingModal
        isOpen={isBookingModalOpen}
        onClose={handleCloseBookingModal}
        preselectedService={preselectedService}
      />

    </div>
  );
}
