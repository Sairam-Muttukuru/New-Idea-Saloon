import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, Scissors, User, Phone, CheckCircle, MessageCircle, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function AppointmentBookingModal({ isOpen, onClose, preselectedService = '' }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: 'Signature Haircut & Wash',
    category: 'Hair',
    date: new Date().toISOString().split('T')[0],
    time: '11:00 AM',
    name: '',
    phone: '',
    notes: '',
  });

  const availableServices = [
    { name: 'Signature Haircut & Wash', category: 'Hair' },
    { name: 'Intensive Hair Spa & Scalp Therapy', category: 'Hair' },
    { name: 'Deep Conditioning & Keratin Care', category: 'Hair' },
    { name: 'Custom Hair Coloring & Root Touchup', category: 'Styling' },
    { name: 'Dimensional Streaks & Global Highlights', category: 'Styling' },
    { name: 'Blowdry, Ironing & Event Styling', category: 'Styling' },
    { name: 'Herbal & Fruit Glow Facial', category: 'Beauty' },
    { name: 'Deep Cleansing Cleanup & Detan Pack', category: 'Beauty' },
    { name: 'Hand & Foot Care Therapy', category: 'Beauty' },
    { name: 'Precision Beard Shaping & Razor Trim', category: 'Grooming' },
    { name: 'Face D-Tan & Refreshing Massage', category: 'Grooming' },
    { name: 'Complete Grooming Package', category: 'Grooming' },
  ];

  const timeSlots = [
    '10:00 AM', '11:00 AM', '12:00 PM', '01:30 PM',
    '03:00 PM', '04:30 PM', '06:00 PM', '07:30 PM'
  ];

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({
        ...prev,
        service: preselectedService
      }));
    }
  }, [preselectedService]);

  if (!isOpen) return null;

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#F3E5AB', '#FFFFFF', '#C5A059']
    });
  };

  const handleWhatsAppBooking = (e) => {
    e.preventDefault();
    const cleanPhone = '919440906313';
    const message = `Hello PS Unisex Salon! ✨%0A%0AI would like to plan an appointment:%0A%0A✂️ Service: ${encodeURIComponent(formData.service)}%0A📅 Preferred Date: ${formData.date}%0A⏰ Preferred Time: ${formData.time}%0A👤 Client Name: ${encodeURIComponent(formData.name || 'Guest')}%0A📞 Client Phone: ${encodeURIComponent(formData.phone || 'N/A')}${formData.notes ? `%0A📝 Notes: ${encodeURIComponent(formData.notes)}` : ''}%0A%0APlease confirm availability. Thank you!`;

    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${message}`;
    triggerConfetti();
    setStep(2);

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 800);
  };

  const handleDirectCall = () => {
    window.location.href = 'tel:+919440906313';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-fade-in">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-lg glass-salon-gold rounded-3xl p-6 sm:p-9 border border-[#D4AF37]/50 shadow-2xl overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer z-10"
        >
          <X size={18} />
        </button>

        {step === 1 ? (
          <form onSubmit={handleWhatsAppBooking} className="space-y-5">
            
            {/* Header */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[11px] font-mono font-bold text-[#F3E5AB] uppercase tracking-wider mb-2">
                <Scissors size={12} className="text-[#D4AF37]" />
                <span>PS UNISEX SALON APPOINTMENT</span>
              </div>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white">
                Plan Your Salon Visit
              </h3>
              <p className="text-xs text-[#A3969B] mt-1">
                Select your service, choose preferred timing, and send your request directly via WhatsApp or call.
              </p>
            </div>

            {/* Service Dropdown */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-[#F3E5AB] font-semibold uppercase tracking-wider block">
                Select Service
              </label>
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-black/80 border border-white/20 text-white font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                required
              >
                {availableServices.map((srv, idx) => (
                  <option key={idx} value={srv.name} className="bg-[#141214] text-white">
                    [{srv.category}] {srv.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Date & Time Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-[#F3E5AB] font-semibold uppercase tracking-wider block">
                  Preferred Date
                </label>
                <div className="relative">
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black/80 border border-white/20 text-white font-sans text-xs sm:text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-[#F3E5AB] font-semibold uppercase tracking-wider block">
                  Preferred Time Slot
                </label>
                <select
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black/80 border border-white/20 text-white font-sans text-xs sm:text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                  required
                >
                  {timeSlots.map((t) => (
                    <option key={t} value={t} className="bg-[#141214] text-white">
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Name & Phone Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-[#F3E5AB] font-semibold uppercase tracking-wider block">
                  Your Full Name
                </label>
                <div className="relative">
                  <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A3969B]" />
                  <input
                    type="text"
                    placeholder="e.g. Ramesh / Priya"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/80 border border-white/20 text-white font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-[#F3E5AB] font-semibold uppercase tracking-wider block">
                  Your Phone Number
                </label>
                <div className="relative">
                  <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A3969B]" />
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/80 border border-white/20 text-white font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Submit Actions */}
            <div className="pt-2 space-y-2.5">
              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] hover:from-[#F3E5AB] hover:to-[#D4AF37] text-black font-mono font-black text-sm tracking-wider uppercase shadow-xl shadow-[#D4AF37]/35 flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.02]"
              >
                <MessageCircle size={18} />
                <span>Confirm via WhatsApp Booking</span>
              </button>

              <button
                type="button"
                onClick={handleDirectCall}
                className="w-full py-3 rounded-2xl bg-white/5 hover:bg-white/10 text-white border border-white/15 font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Phone size={14} className="text-[#D4AF37]" />
                <span>Or Call Salon Directly: +91 94409 06313</span>
              </button>
            </div>

          </form>
        ) : (
          /* Confirmation State */
          <div className="text-center py-6 space-y-5">
            <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] mx-auto animate-bounce">
              <CheckCircle size={32} />
            </div>

            <h3 className="font-serif-luxury text-3xl font-bold text-white">
              Booking Request Prepared!
            </h3>

            <p className="text-xs sm:text-sm text-[#A3969B] leading-relaxed max-w-sm mx-auto">
              Your appointment request for <strong className="text-white">{formData.service}</strong> on <strong className="text-[#D4AF37]">{formData.date}</strong> at <strong className="text-[#D4AF37]">{formData.time}</strong> has been opened in WhatsApp.
            </p>

            <div className="pt-4 flex flex-col gap-2">
              <button
                onClick={() => {
                  setStep(1);
                  onClose();
                }}
                className="w-full py-3.5 rounded-2xl bg-[#D4AF37] text-black font-mono font-bold text-xs"
              >
                Close & Return to Salon
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
