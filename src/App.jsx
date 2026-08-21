import React, { useState } from 'react';
import SalonNavbar from './components/SalonNavbar';
import HeroCarousel from './components/HeroCarousel';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ReviewsSection from './components/ReviewsSection';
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

  return (
    <div className="min-h-screen bg-[#0A090A] text-[#FAF7F2] flex flex-col relative selection:bg-[#D4AF37] selection:text-black">
      
      {/* 1. TOP NAVIGATION */}
      <SalonNavbar onOpenBookingModal={() => handleOpenBookingModal()} />

      {/* 2. HERO CAROUSEL (Replaced 3D Walk-in with Interactive Auto-Sliding Carousel) */}
      <HeroCarousel onOpenBookingModal={handleOpenBookingModal} />

      {/* 3. ABOUT THE SALON */}
      <AboutSection onOpenBookingModal={handleOpenBookingModal} />

      {/* 4. SERVICES MENU & INSTANT BOOKING */}
      <ServicesSection
        onOpenBookingModal={handleOpenBookingModal}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* 5. CUSTOMER REVIEWS & RATINGS */}
      <ReviewsSection />

      {/* 6. LOCATION, GOOGLE MAPS & CONTACT DETAILS */}
      <LocationSection onOpenBookingModal={handleOpenBookingModal} />

      {/* 7. FOOTER */}
      <SalonFooter onOpenBookingModal={handleOpenBookingModal} />

      {/* 8. FLOATING WHATSAPP & DIRECT CALL BUTTONS */}
      <FloatingActions />

      {/* 9. APPOINTMENT BOOKING MODAL */}
      <AppointmentBookingModal
        isOpen={isBookingModalOpen}
        onClose={handleCloseBookingModal}
        preselectedService={preselectedService}
      />

    </div>
  );
}
